const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      

      if (decoded.id === 'admin' && decoded.role === 'admin') {
        req.user = { _id: 'admin', role: 'admin' };
      } else {
        req.user = await User.findById(decoded.id).select('-password');
        req.user.role = decoded.role; 
      }
      

      next();
    } catch (error) {
      
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const adminProtect = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `User role ${req.user ? req.user.role : 'undefined'} is not authorized to access this route` });
    }
    next();
  };
};

module.exports = { protect, adminProtect, authorizeRoles };