import { EqualizerSettings, Song } from '../types';

export class AudioEngine {
  private static instance: AudioEngine;
  private audioCtx: AudioContext | null = null;
  private audioElement: HTMLAudioElement;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private gainNode: GainNode | null = null;
  
  // 5 EQ Filters
  private eqFilters: {
    f60: BiquadFilterNode;
    f250: BiquadFilterNode;
    f1000: BiquadFilterNode;
    f4000: BiquadFilterNode;
    f16000: BiquadFilterNode;
  } | null = null;

  // Bass Boost Filter
  private bassFilter: BiquadFilterNode | null = null;

  // Synthesizer Fallback Engine for reliable rich audio
  private synthInterval: number | null = null;
  private synthGain: GainNode | null = null;
  private isSynthesizing: boolean = false;
  private synthStep: number = 0;
  private currentPreset: string = 'synthwave';

  // Listeners
  private timeUpdateCallbacks: ((time: number, duration: number) => void)[] = [];
  private stateChangeCallbacks: ((isPlaying: boolean) => void)[] = [];
  private trackEndCallbacks: (() => void)[] = [];

  private isInitialized = false;
  private isPlaying = false;
  private currentSong: Song | null = null;

  private constructor() {
    this.audioElement = new Audio();
    this.audioElement.crossOrigin = 'anonymous';
    this.audioElement.preload = 'auto';

    this.setupAudioElementListeners();
  }

  public static getInstance(): AudioEngine {
    if (!AudioEngine.instance) {
      AudioEngine.instance = new AudioEngine();
    }
    return AudioEngine.instance;
  }

  private initAudioContext() {
    if (this.isInitialized) return;

    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioContextClass();

      // Analyser Node
      this.analyserNode = this.audioCtx.createAnalyser();
      this.analyserNode.fftSize = 256;
      this.analyserNode.smoothingTimeConstant = 0.8;

      // Master Gain
      this.gainNode = this.audioCtx.createGain();

      // EQ Filters
      const f60 = this.audioCtx.createBiquadFilter();
      f60.type = 'lowshelf';
      f60.frequency.value = 60;

      const f250 = this.audioCtx.createBiquadFilter();
      f250.type = 'peaking';
      f250.frequency.value = 250;
      f250.Q.value = 1.0;

      const f1000 = this.audioCtx.createBiquadFilter();
      f1000.type = 'peaking';
      f1000.frequency.value = 1000;
      f1000.Q.value = 1.0;

      const f4000 = this.audioCtx.createBiquadFilter();
      f4000.type = 'peaking';
      f4000.frequency.value = 4000;
      f4000.Q.value = 1.0;

      const f16000 = this.audioCtx.createBiquadFilter();
      f16000.type = 'highshelf';
      f16000.frequency.value = 16000;

      this.bassFilter = this.audioCtx.createBiquadFilter();
      this.bassFilter.type = 'lowshelf';
      this.bassFilter.frequency.value = 90;
      this.bassFilter.gain.value = 0;

      this.eqFilters = { f60, f250, f1000, f4000, f16000 };

      // Try hooking media element
      try {
        this.sourceNode = this.audioCtx.createMediaElementSource(this.audioElement);
        // Chain: source -> bass -> f60 -> f250 -> f1000 -> f4000 -> f16000 -> gain -> analyser -> destination
        this.sourceNode
          .connect(this.bassFilter)
          .connect(f60)
          .connect(f250)
          .connect(f1000)
          .connect(f4000)
          .connect(f16000)
          .connect(this.gainNode)
          .connect(this.analyserNode)
          .connect(this.audioCtx.destination);
      } catch (e) {
        console.warn('Media element source already connected or restricted:', e);
      }

      // Synth Gain Node
      this.synthGain = this.audioCtx.createGain();
      this.synthGain.gain.value = 0.35;
      this.synthGain
        .connect(this.bassFilter)
        .connect(f60)
        .connect(f250)
        .connect(f1000)
        .connect(f4000)
        .connect(f16000)
        .connect(this.gainNode)
        .connect(this.analyserNode)
        .connect(this.audioCtx.destination);

      this.isInitialized = true;
    } catch (e) {
      console.error('Failed to init Web Audio API:', e);
    }
  }

  private setupAudioElementListeners() {
    this.audioElement.addEventListener('timeupdate', () => {
      if (!this.isSynthesizing) {
        const time = this.audioElement.currentTime;
        const dur = this.audioElement.duration || (this.currentSong ? this.currentSong.duration : 180);
        this.notifyTimeUpdate(time, dur);
      }
    });

    this.audioElement.addEventListener('ended', () => {
      this.isPlaying = false;
      this.notifyStateChange(false);
      this.notifyTrackEnd();
    });

    this.audioElement.addEventListener('error', () => {
      // Fallback seamlessly to synth audio generator on network or CORS errors
      console.log('Audio file error or CORS restriction, switching to procedural synth engine.');
      if (this.isPlaying && this.currentSong) {
        this.startSynthesizer(this.currentSong.synthPreset || 'synthwave');
      }
    });

    this.audioElement.addEventListener('play', () => {
      this.isPlaying = true;
      this.notifyStateChange(true);
    });

    this.audioElement.addEventListener('pause', () => {
      if (!this.isSynthesizing) {
        this.isPlaying = false;
        this.notifyStateChange(false);
      }
    });
  }

  public async loadAndPlay(song: Song, startTime = 0) {
    this.initAudioContext();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    this.currentSong = song;
    this.stopSynthesizer();

    if (song.audioUrl && !song.audioUrl.startsWith('synth://')) {
      try {
        this.audioElement.src = song.audioUrl;
        this.audioElement.currentTime = startTime;
        await this.audioElement.play();
        this.isPlaying = true;
        this.notifyStateChange(true);
      } catch (err) {
        console.warn('Playback standard error, launching procedural synth generator:', err);
        this.startSynthesizer(song.synthPreset || 'synthwave', startTime);
      }
    } else {
      this.startSynthesizer(song.synthPreset || 'synthwave', startTime);
    }
  }

  public async togglePlay(): Promise<boolean> {
    this.initAudioContext();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      await this.play();
      return true;
    }
  }

  public async play() {
    this.initAudioContext();
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    if (this.isSynthesizing) {
      this.isPlaying = true;
      this.startSynthesizer(this.currentPreset);
      this.notifyStateChange(true);
      return;
    }

    if (this.audioElement.src) {
      try {
        await this.audioElement.play();
        this.isPlaying = true;
        this.notifyStateChange(true);
      } catch {
        if (this.currentSong) {
          this.startSynthesizer(this.currentSong.synthPreset || 'synthwave');
        }
      }
    } else if (this.currentSong) {
      this.startSynthesizer(this.currentSong.synthPreset || 'synthwave');
    }
  }

  public pause() {
    if (this.isSynthesizing) {
      this.stopSynthesizer();
      this.isPlaying = false;
      this.notifyStateChange(false);
      return;
    }
    this.audioElement.pause();
    this.isPlaying = false;
    this.notifyStateChange(false);
  }

  public seek(timeInSeconds: number) {
    if (this.isSynthesizing) {
      this.synthStep = Math.floor(timeInSeconds * 4);
      const dur = this.currentSong ? this.currentSong.duration : 180;
      this.notifyTimeUpdate(timeInSeconds, dur);
    } else {
      this.audioElement.currentTime = timeInSeconds;
    }
  }

  public setVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.audioElement.volume = clamped;
    if (this.gainNode) {
      this.gainNode.gain.setTargetAtTime(clamped, this.audioCtx?.currentTime || 0, 0.05);
    }
  }

  public setPlaybackRate(rate: number) {
    this.audioElement.playbackRate = rate;
  }

  public updateEqualizer(settings: EqualizerSettings) {
    if (!this.eqFilters || !this.bassFilter || !this.audioCtx) return;

    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    if (!settings.enabled) {
      this.eqFilters.f60.gain.setTargetAtTime(0, now, 0.05);
      this.eqFilters.f250.gain.setTargetAtTime(0, now, 0.05);
      this.eqFilters.f1000.gain.setTargetAtTime(0, now, 0.05);
      this.eqFilters.f4000.gain.setTargetAtTime(0, now, 0.05);
      this.eqFilters.f16000.gain.setTargetAtTime(0, now, 0.05);
      this.bassFilter.gain.setTargetAtTime(0, now, 0.05);
      return;
    }

    this.eqFilters.f60.gain.setTargetAtTime(settings.bands['60Hz'], now, 0.05);
    this.eqFilters.f250.gain.setTargetAtTime(settings.bands['250Hz'], now, 0.05);
    this.eqFilters.f1000.gain.setTargetAtTime(settings.bands['1kHz'], now, 0.05);
    this.eqFilters.f4000.gain.setTargetAtTime(settings.bands['4kHz'], now, 0.05);
    this.eqFilters.f16000.gain.setTargetAtTime(settings.bands['16kHz'], now, 0.05);

    // Bass boost extra gain
    const bassBoostGain = settings.bassBoost * 1.5;
    this.bassFilter.gain.setTargetAtTime(bassBoostGain, now, 0.05);
  }

  public getVisualizerData(): { freqData: Uint8Array; timeData: Uint8Array } {
    if (!this.analyserNode) {
      return { freqData: new Uint8Array(64), timeData: new Uint8Array(64) };
    }

    const freqData = new Uint8Array(this.analyserNode.frequencyBinCount);
    const timeData = new Uint8Array(this.analyserNode.frequencyBinCount);

    this.analyserNode.getByteFrequencyData(freqData);
    this.analyserNode.getByteTimeDomainData(timeData);

    return { freqData, timeData };
  }

  // --- Real Web Audio Synthesizer Engine (Rich Ambient & Music Generator) ---
  private startSynthesizer(preset: string, startSecond = 0) {
    this.initAudioContext();
    this.stopSynthesizer();
    this.isSynthesizing = true;
    this.isPlaying = true;
    this.currentPreset = preset;
    this.notifyStateChange(true);

    const bpm = this.currentSong?.bpm || 110;
    const intervalMs = (60 / bpm / 4) * 1000; // 16th notes
    this.synthStep = Math.floor(startSecond * (bpm / 60) * 4);

    let currentTime = startSecond;
    const duration = this.currentSong?.duration || 180;

    // Musical scale frequencies (A minor / C major pentatonic & chords)
    const scale = [130.81, 146.83, 164.81, 174.61, 196.0, 220.0, 246.94, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const bassScale = [65.41, 73.42, 82.41, 87.31, 98.0, 110.0];

    this.synthInterval = window.setInterval(() => {
      if (!this.audioCtx || !this.synthGain) return;

      currentTime += intervalMs / 1000;
      this.synthStep++;

      if (currentTime >= duration) {
        this.stopSynthesizer();
        this.notifyTrackEnd();
        return;
      }

      this.notifyTimeUpdate(currentTime, duration);

      // Play notes on steps
      const step = this.synthStep % 32;

      // Kick drum on 0, 8, 16, 24
      if (step % 8 === 0 && (preset === 'house' || preset === 'synthwave' || preset === 'cyberpunk')) {
        this.playKick();
      }

      // Snare on 8, 24
      if ((step === 8 || step === 24) && (preset === 'lofi' || preset === 'synthwave' || preset === 'funk')) {
        this.playSnare();
      }

      // Hi-hat on every odd 4th
      if (step % 2 === 0) {
        this.playHiHat(preset === 'lofi' ? 0.05 : 0.08);
      }

      // Bass note
      if (step % 4 === 0) {
        const bassIdx = (Math.floor(this.synthStep / 16) + (step / 4)) % bassScale.length;
        this.playBassNote(bassScale[bassIdx], preset);
      }

      // Melody arpeggio
      if (step % 2 === 0 || preset === 'ambient' || preset === 'classical') {
        const melIdx = (this.synthStep * 3 + Math.floor(this.synthStep / 7)) % scale.length;
        this.playLeadNote(scale[melIdx], preset);
      }
    }, intervalMs);
  }

  private playKick() {
    if (!this.audioCtx || !this.synthGain) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.frequency.setValueAtTime(140, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.audioCtx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.7, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.synthGain);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.16);
  }

  private playSnare() {
    if (!this.audioCtx || !this.synthGain) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, this.audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, this.audioCtx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.synthGain);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.13);
  }

  private playHiHat(vol = 0.08) {
    if (!this.audioCtx || !this.synthGain) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'highpass' as unknown as OscillatorType;
    osc.frequency.setValueAtTime(6000, this.audioCtx.currentTime);

    gain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(this.synthGain);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.06);
  }

  private playBassNote(freq: number, preset: string) {
    if (!this.audioCtx || !this.synthGain) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = preset === 'cyberpunk' ? 'sawtooth' : preset === 'synthwave' ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

    gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(this.synthGain);

    osc.start();
    osc.stop(this.audioCtx.currentTime + 0.42);
  }

  private playLeadNote(freq: number, preset: string) {
    if (!this.audioCtx || !this.synthGain) return;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = preset === 'lofi' ? 'sine' : preset === 'ambient' ? 'sine' : preset === 'acoustic' ? 'triangle' : 'triangle';
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

    const dur = preset === 'ambient' ? 1.2 : 0.35;
    gain.gain.setValueAtTime(0.18, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + dur);

    osc.connect(gain);
    gain.connect(this.synthGain);

    osc.start();
    osc.stop(this.audioCtx.currentTime + dur + 0.05);
  }

  private stopSynthesizer() {
    if (this.synthInterval !== null) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
    this.isSynthesizing = false;
  }

  public setEqualizerSettings(settings: EqualizerSettings) {
    this.updateEqualizer(settings);
  }

  public destroy() {
    this.stopSynthesizer();
    try {
      this.audioElement.pause();
      this.audioElement.src = '';
    } catch {
      // ignore
    }
    this.timeUpdateCallbacks = [];
    this.stateChangeCallbacks = [];
    this.trackEndCallbacks = [];
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      try {
        this.audioCtx.close();
      } catch {
        // ignore
      }
      this.audioCtx = null;
      this.isInitialized = false;
    }
  }

  // --- Subscriptions ---
  public onTimeUpdate(cb: (time: number, duration: number) => void) {
    this.timeUpdateCallbacks.push(cb);
    return () => {
      this.timeUpdateCallbacks = this.timeUpdateCallbacks.filter(c => c !== cb);
    };
  }

  public onStateChange(cb: (isPlaying: boolean) => void) {
    this.stateChangeCallbacks.push(cb);
    return () => {
      this.stateChangeCallbacks = this.stateChangeCallbacks.filter(c => c !== cb);
    };
  }

  public onTrackEnd(cb: () => void) {
    this.trackEndCallbacks.push(cb);
    return () => {
      this.trackEndCallbacks = this.trackEndCallbacks.filter(c => c !== cb);
    };
  }

  private notifyTimeUpdate(time: number, duration: number) {
    this.timeUpdateCallbacks.forEach(cb => cb(time, duration));
  }

  private notifyStateChange(isPlaying: boolean) {
    this.stateChangeCallbacks.forEach(cb => cb(isPlaying));
  }

  private notifyTrackEnd() {
    this.trackEndCallbacks.forEach(cb => cb());
  }

  public getCurrentTime(): number {
    return this.audioElement.currentTime;
  }

  public getDuration(): number {
    return this.audioElement.duration || (this.currentSong?.duration || 0);
  }
}
