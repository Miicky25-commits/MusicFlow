const bcrypt = require('bcryptjs');
const authConfig = require('../config/auth.config');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(authConfig.SALT_ROUNDS);
  return bcrypt.hash(password, salt);
};

const comparePassword = async (password, hash) => {
  return bcrypt.compare(password, hash);
};

module.exports = {
  hashPassword,
  comparePassword
};
