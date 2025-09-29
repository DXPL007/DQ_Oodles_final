const { User } = require('@models');
const {
  handleResponse,
  handleError,
} = require('@app/v1/utils');
const { loginUserValidator } = require('./validators/login-user.validator');
const i18next = require('@app/v1/i18n');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.me = async (req, res) => {
  return handleResponse(res, { data: { ...req.user } })
}

exports.login = async (req, res) => {
  const { error } = loginUserValidator.validate(req.body);
  if (error) return handleError(error, req, res);

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return handleError(i18next.t('user.notFound'), req, res);
    }

    if (user.status === 'suspended') {
      return handleError(i18next.t('auth.accountSuspended'), req, res);
    }

    if (user.status !== 'active') {
      return handleError(i18next.t('auth.verifyAccount'), req, res, { pending_verification: true });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return handleError(i18next.t('auth.incorrectCredentials'), req, res);
    }

    const access_token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_ACCESS_TOKEN_SECRET,
      { expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN }
    );

    const refresh_token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_REFRESH_TOKEN_SECRET,
      { expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRES_IN }
    );

    return handleResponse(res, {
      message: i18next.t('auth.successMessage'),
      access_token,
      refresh_token,
      error: false,
    });
    
  } catch (err) {
    return handleError(err, req, res);
  }
};
