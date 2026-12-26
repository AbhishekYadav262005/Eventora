const authService = require('../services/authService');
const { validateRegistrationInput, validateLoginInput } = require('../validators/authValidator');
const GlobalError = require('../utils/GlobalError');


async function register(req, res, next) {
  try {
    const validation = validateRegistrationInput(req.body);
    if (!validation.isValid) {
      throw new GlobalError(validation.errors[0], 400, validation.errors);
    }

    const result = await authService.registerUser(validation.value);
    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
}


async function login(req, res, next) {
  try {
    const validation = validateLoginInput(req.body);
    if (!validation.isValid) {
      throw new GlobalError(validation.errors[0], 400, validation.errors);
    }

    const result = await authService.loginUser(validation.value);
    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      data: result,
    });
  } catch (err) {
    return next(err);
  }
}


function getMe(req, res) {
  return res.status(200).json({
    success: true,
    data: {
      user: req.user.toJSON ? req.user.toJSON() : req.user,
    },
  });
}

module.exports = {
  register,
  login,
  getMe,
};