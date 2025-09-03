const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`✅ MongoDB connecté à : ${mongoose.connection.host}`.green.bold);
    } catch (error) {
        console.error(`❌ Erreur MongoDB : ${error.message}`.red.bold);
        setTimeout(connectDB, 5000); // Reconnexion après 5s
    }
};

// Événement : déconnexion
mongoose.connection.on("disconnected", () => {
    console.log("⚠️ MongoDB déconnecté. Tentative de reconnexion...".yellow.bold);
    connectDB();
});

// Événement : erreur pendant l’exécution
mongoose.connection.on("error", (err) => {
    console.error(`❌ Erreur MongoDB en cours d'exécution : ${err.message}`.red.bold);
});


module.exports = connectDB;