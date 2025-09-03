const connectDB = require("./src/db/mongoose");
const Owner = require("./src/models/owner");
const bcryptjs = require("bcryptjs");
require("dotenv").config();
const mongoose = require("mongoose");
const colors = require("colors");




connectDB()


const owners = [
  { name: "Dan Fortinho", username: "dan", password: "admin123", role: "admin" },
  { name: "Alice", username: "alice", password: "123456", role: "operateur" },
  { name: "Bob", username: "bob", password: "123456", role: "operateur" },
  { name: "Charlie", username: "charlie", password: "123456", role: "operateur" },
  { name: "David", username: "david", password: "123456", role: "operateur" },
  { name: "Emma", username: "emma", password: "123456", role: "operateur" },
  { name: "Frank", username: "frank", password: "123456", role: "operateur" },
  { name: "Grace", username: "grace", password: "123456", role: "operateur" },
  { name: "Henry", username: "henry", password: "123456", role: "operateur" },
  { name: "Isabelle", username: "isabelle", password: "123456", role: "operateur" },
  { name: "Jack", username: "jack", password: "123456", role: "operateur" }
];

const seedDB = async () => {
  try {

        const conn = await mongoose.connect(process.env.MONGODB_URI);
   
           console.log(`✅ MongoDB connecté à : ${mongoose.connection.host}`.green.bold);

    console.log("Connected to MongoDB ✅");
    // Supprimer les anciens utilisateurs
    await Owner.deleteMany();
    console.log("Old users deleted");

    // Hasher les mots de passe avant insertion
    const hashedOwners = await Promise.all(
      owners.map(async (owner) => {
        const hashedPassword = await bcryptjs.hash(owner.password, 10); // 10 = salt rounds
        return { ...owner, password: hashedPassword };
      })
    );

    // Insérer les utilisateurs
    await Owner.insertMany(hashedOwners);
    console.log("10 users inserted with hashed passwords ✅");

   /*   // Insérer les nouveaux utilisateurs
    await User.insertMany(users);
    console.log("10 users inserted ✅"); */
    mongoose.connection.close();
  } catch (error) {
    console.error(`❌ Erreur MongoDB : ${error.message}`.red.bold);
        setTimeout(connectDB, 5000); // Reconnexion après 5s
  }
};

seedDB();
