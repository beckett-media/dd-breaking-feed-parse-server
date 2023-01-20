const jwt = require('jsonwebtoken');

const auth = req => {
  const token = req.headers['x-auth-token'];
  if (!token) {
    throw new Parse.Error(401, 'Access denied. No token provided.');
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY);
    req.user = decoded;
  } catch (ex) {
    console.log(ex);
    throw new Parse.Error(401, 'Invalid Token');
  }
};

module.exports = auth;
