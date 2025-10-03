const express = require('express')
const mongoose = require('mongoose')
const router = new express.Router()



router.get("/", async (req, res) => {
    console.log("object")
   try {
    // Vérifie l'état de la connexion MongoDB
    if (mongoose.connection.readyState === 1) {
      return res.status(200).json({ status: "ok", db: "connected" });
    } else {
      return res.status(503).json({ status: "error", db: "disconnected" });
    }
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  } 
});


module.exports = router