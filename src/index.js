const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();
const connectDB = require("./db/mongoose");
const { errorHandler } = require("./middlewares/errorMiddleware");
const mongooseErrorHandler = require("./middlewares/mongooseErrorHandler");
const { ensureCurrentSchoolYear } = require("./schoolYearScheduler");

const app = express();

// Middleware globaux
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sécurité CORS
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Logger personnalisé
app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
        const duration = Date.now() - start;
        const method = req.method;
        const url = req.originalUrl;
        const status = res.statusCode;
        const statusColor =
            status >= 500 ? "\x1b[31m" : status >= 400 ? "\x1b[33m" : "\x1b[32m";
        console.log(
            `${method} ${url} ${statusColor}${status}\x1b[0m - ${duration}ms - IP: ${req.ip}`
        );
    });
    next();
});

// Route de test
app.get("/", (req, res) => {
    res.status(200).json({
        state: true,
        message: "WELCOME TO KELASI APP MANAGEMENT",
    });
});

// Chargement automatique des routes
const routesPath = path.join(__dirname, "routes");
fs.readdirSync(routesPath).forEach((file) => {
    if (file.endsWith(".js")) {
        const routeName = file.replace(".js", "");
        app.use(`/api/${routeName}`, require(path.join(routesPath, file)));
        console.log(`✅ Route /api/${routeName} chargée`);
    }
});

// Middleware global pour gérer les erreurs Mongoose
app.use(mongooseErrorHandler);

// Middleware global gestion erreurs
app.use(errorHandler);


// Connexion DB et lancement serveur
const PORT = process.env.PORT || 3000;
connectDB()
    .then(async() => {
        // === Vérifie ou crée l'année scolaire courante au démarrage ===
    await ensureCurrentSchoolYear();

    // === Le cron tourne déjà automatiquement (task) ===
    console.log("⏰ Scheduler des années scolaires actif");
        app.listen(PORT, () => {
            console.log(`🚀 Server started on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ Erreur de connexion à MongoDB:", err);
        process.exit(1);
    });