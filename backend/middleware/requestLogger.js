const requestLogger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log(`Time: ${new Date().toLocaleString()}`);

  next();
};

module.exports = requestLogger;