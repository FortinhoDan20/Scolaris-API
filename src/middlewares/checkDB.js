// middleware/checkDB.js
const mongoose = require("mongoose");

function checkDB(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "🚨 Base de données indisponible. Réessaie plus tard."
    });
  }
  next();
}

module.exports = checkDB
