const connectDB = require("./src/db/mongoose");
const Classroom = require("./src/models/classroom");
require("dotenv").config();
const mongoose = require("mongoose");
const colors = require("colors");

//connectDB()

const classroomsMatPrSec = [
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848c",
    classroom: "1ère Maternelle",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848c",
    classroom: "2é Maternelle",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848c",
    classroom: "3é Maternelle",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "1ère A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "1ère B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "1ère C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "1ère D",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "2é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "2é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "2é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "2é D",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "3é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "3é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "3é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "3é D",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "4é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "4é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "4é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "4é D",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "5é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "5é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "5é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "5é D",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "6é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "6é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "6é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848d",
    classroom: "6é D",
  },
    {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "7é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "7é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "7é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "7é D",
  },
    {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "8é A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "8é B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "8é C",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56ba476878ac913b3848e",
    classroom: "8é D",
  },
];
const classroomsHum = [
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "1ère A",
  },
 {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "1ère B",
  },
    {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "2è A",
  },
 {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "2è B",
  },
      {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "3è A",
  },
 {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "3è B",
  },
      {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "4è A",
  },
 {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea459",
    classroom: "4è B",
  },
{
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "1ère A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "1ère B",
  },{
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "2è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "2è B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "3è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "3è B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "3è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45a",
    classroom: "3è B",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "1ère A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "1ère B",
  },
   {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "2è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "2è B",
  },
   {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "3è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "3è B",
  },
   {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "4è A",
  },
  {
    school: "68a0d67544afc5091fca3a26",
    cycle: "68d56f01713de60aa98e1fbc",
    options: "68d56fd34fa0659c829ea45b",
    classroom: "4è B",
  },
];

const seedDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(
      `✅ MongoDB connecté à : ${mongoose.connection.host}`.green.bold
    );

    console.log("Connected to MongoDB ✅");
    // Supprimer les anciens utilisateurs
    await Classroom.deleteMany();
    console.log("Old users deleted");

    // Hasher les mots de passe avant insertion

    // Insérer les utilisateurs
    await Classroom.insertMany(classroomsMatPrSec);
    await Classroom.insertMany(classroomsHum);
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
