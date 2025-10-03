const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
  try {
    console.log("⏳ Tentative de connexion à MongoDB...".cyan.bold);

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000, // 10s pour trouver le serveur
      connectTimeoutMS: 20000,        // 20s pour établir la connexion TCP
      socketTimeoutMS: 45000,         // 45s pour garder la connexion active
    });

    console.log(
      `✅ MongoDB connecté à : ${mongoose.connection.host}`.green.bold
    );
  } catch (error) {
    console.error(`❌ Erreur MongoDB : ${error.message}`.red.bold);
    console.log("🔁 Nouvelle tentative dans 5 secondes...".yellow.bold);

    setTimeout(connectDB, 5000); // Réessayer après 5s
  }
};

// Événement : déconnexion
mongoose.connection.on("disconnected", () => {
  console.log("⚠️ MongoDB déconnecté. Tentative de reconnexion...".yellow.bold);
  setTimeout(connectDB, 5000); // éviter de spammer
});

// Événement : erreur pendant l’exécution
mongoose.connection.on("error", (err) => {
  console.error(
    `❌ Erreur MongoDB en cours d'exécution : ${err.message}`.red.bold
  );
});

module.exports = connectDB;

