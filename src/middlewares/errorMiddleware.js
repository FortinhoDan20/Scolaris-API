const fs = require("fs");
const path = require("path");

// Fonction pour écrire dans un fichier de logs
const logErrorToFile = (err, req) => {
    const logDir = path.join(__dirname, "../logs");
    const logFile = path.join(logDir, "errors.log");

    // Crée le dossier logs s'il n'existe pas
    if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir);
    }

    const logMessage = `[${new Date().toISOString()}] ${req.method} ${
    req.originalUrl
  } 
Status: ${err.statusCode || 500} 
Message: ${err.message}
Stack: ${err.stack}\n\n`;

    fs.appendFileSync(logFile, logMessage, "utf8");
};

// Middleware de gestion des erreurs
const errorHandler = (err, req, res, next) => {
    const statusCode =
        res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

    // On log l'erreur dans un fichier
    logErrorToFile(err, req);

    res.status(statusCode).json({
        success: false,
        message: err.message || "Une erreur est survenue",
        stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
    });
};

module.exports = { errorHandler };