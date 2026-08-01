// Importation des modules
const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");

// Charger les variables d'environnement
dotenv.config();

// Connexion à MongoDB
connectDB();

// Initialisation d'Express
const app = express();
app.use(cors());

// Middleware pour lire le JSON
app.use(express.json());

/*
==========================================
GET : Retourner tous les utilisateurs
==========================================
*/

app.get("/users", async (req, res) => {
  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
});

/*
==========================================
POST : Ajouter un utilisateur
==========================================
*/

app.post("/users", async (req, res) => {

  try {

    const user = new User(req.body);

    await user.save();

    res.status(201).json(user);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }

});

/*
==========================================
PUT : Modifier un utilisateur
==========================================
*/

app.put("/users/:id", async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(user);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }

});

/*
==========================================
DELETE : Supprimer un utilisateur
==========================================
*/

app.delete("/users/:id", async (req, res) => {

  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "Utilisateur supprimé avec succès"
    });

  } catch (error) {

    res.status(400).json({ message: error.message });

  }

});

// Lancement du serveur
// Servir le frontend React en production
const path = require("path");
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "public")));
  app.get(/^(?!\/users).*/, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  });
}
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});