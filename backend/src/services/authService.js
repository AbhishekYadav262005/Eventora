const User = require('../models/User');
const GlobalError = require('../utils/GlobalError');
const { signToken } = require('../utils/jwt');


function buildAuthResponse(user) {
  const token = signToken({ userId: user._id.toString(), role: user.role });
  return {
    user: user.toJSON(),
    token,
  };
}


async function registerUser({ name, email, password }) {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new GlobalError('Email is already registered.', 409);
  }

  const user = await User.create({
    name,
    email,
    password,
    role: 'user',
  });

  return buildAuthResponse(user);
}


async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new GlobalError('Invalid email or password.', 401);
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new GlobalError('Invalid email or password.', 401);
  }

  return buildAuthResponse(user);
}

module.exports = {
  registerUser,
  loginUser,
};