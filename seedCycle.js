const connectDB = require("./src/db/mongoose");
const Cycle = require("./src/models/cycle");
require("dotenv").config();
const mongoose = require("mongoose");
const colors = require("colors");




//connectDB()


const cycles = [
  
  { school: "68a0d67544afc5091fca3a26", name: "Secondaire"},
 
];

const seedDB = async () => {
  try {

        const conn = await mongoose.connect(process.env.MONGODB_URI);
   
           console.log(`✅ MongoDB connecté à : ${mongoose.connection.host}`.green.bold);

    console.log("Connected to MongoDB ✅");
    // Supprimer les anciens utilisateurs
   // await Cycle.deleteMany();
    console.log("Old users deleted");

    // Hasher les mots de passe avant insertion
  

    // Insérer les utilisateurs
    await Cycle.insertMany(cycles);
    console.log("3 cycle inserted ✅");

   /*   // Insérer les nouveaux utilisateurs
    await User.insertMany(users);
    console.log("10 users inserted ✅"); */
    mongoose.connection.close();
  } catch (error) {
    console.error(`❌ Erreur MongoDB : ${error.message}`.red.bold);
        //setTimeout(connectDB, 5000); // Reconnexion après 5s
  }
};

seedDB();
