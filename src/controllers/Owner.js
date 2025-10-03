const Owner = require("../models/owner");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");

// controllers/ownerController.js

const addOwner = asyncHandler(async (req, res) => {
  const { name, username, role } = req.body;

  // Validation du rôle
  if (!["admin", "operateur"].includes(role)) {
    return res.status(400).json({
      error: true,
      message:
        "Le rôle spécifié est invalide. Choisissez entre 'admin' et 'operateur'.",
    });
  }
  const defaultPassword = "123456"; // mot de passe par défaut
  const salt = await bcryptjs.genSalt(10);
  const hashedPassword = await bcryptjs.hash(defaultPassword, salt);

  const owner = new Owner({ name, username, password: hashedPassword, role });
  await owner.save();

  res.status(201).json({
    error: false,
    message: "Compte utlisateur créé avec succès",
    owner: {
      ...owner._doc,
      password: undefined, // Ne jamais renvoyer le mot de passe
    },
  });
});

// controllers/ownerController.js

const loginOwner = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  const owner = await Owner.findOne({ username });

  try {
    if (owner && (await bcryptjs.compare(password, owner.password))) {
      if (owner.isLocked) {
        return res.status(403).json({
          error: true,
          message:
            "Votre compte est bloqué. Veuillez contacter l'administrateur.",
        });
      }

      const token = generateToken(owner._id);

      const { password, ...ownerData } = owner._doc;

      res.status(200).json({
        error: false,
        message: "Connexion réussie",
        owner: ownerData,
        token,
      });
    } else {
      res.status(401).json({
        error: true,
        message: "Identifiants incorrects",
      });
    }
  } catch (error) {
    if (error.message.includes("timed out")) {
      return res
        .status(503)
        .json({
          message: "⏳ Base de données injoignable. Vérifie ta connexion.",
        });
    }
    res.status(500).json({ message: "Erreur serveur." });
  }
});

const getAllOwners = asyncHandler(async (req, res) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1; // Page courante, défaut 1
    const limit = parseInt(req.query.limit) || 10; // Limite par page, défaut 10
    const skip = (page - 1) * limit; // Calcul de l'offset (nombre d'éléments à sauter)

    // Tri
    const sortBy = req.query.sortBy || "createdAt"; // Par défaut, tri par la date de création
    const order = req.query.order === "desc" ? -1 : 1; // Si 'desc' alors tri décroissant

    // Filtre
    const filters = {};

    // Recherche
    if (req.query.search) {
      const searchQuery = req.query.search;
      filters.$or = [
        { name: { $regex: searchQuery, $options: "i" } }, // Recherche par nom (insensible à la casse)
        { username: { $regex: searchQuery, $options: "i" } }, // Recherche par username (insensible à la casse)
      ];
    }

    // Autres filtres
    if (req.query.role) {
      filters.role = req.query.role; // Filtrer par rôle (admin, operateur, etc.)
    }
    if (req.query.isLocked !== undefined) {
      filters.isLocked = req.query.isLocked === "true"; // Filtrer par état de blocage
    }

    // Trouver les propriétaires avec les filtres, le tri et la pagination
    const owners = await Owner.find(filters)
      .sort({
        [sortBy]: order,
      })
      .skip(skip)
      .limit(limit)
      .select("-password") // Ne pas renvoyer le mot de passe
      .exec();

    // Compter le nombre total de propriétaires pour calculer le nombre de pages
    const totalOwners = await Owner.countDocuments(filters);
    console.log("owner data :", owners);
    // Retourner la réponse avec la pagination
    res.status(200).json({
      error: false,
      owners,
      page,
      limit,
      total: totalOwners,
      totalPages: Math.ceil(totalOwners / limit), // Calcul du nombre de pages
    });
  } catch (e) {
    console.error(e); // Log de l'erreur pour le débogage
    res.status(500).json({
      error: true,
      message:
        "Une erreur s'est produite lors de la récupération des propriétaires.",
    });
  }
});

const fetchAllOwners = asyncHandler(async (req, res) => {
  //Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Échapper les regex dangereuses
  const escapeRegex = (text) =>
    text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");

  // Filtres
  const search = req.query.search ? escapeRegex(req.query.search.trim()) : "";
  const sortField = req.query.sortField || "createdAt";
  const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

  // Construire l'objet filtre
  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { username: { $regex: search, $options: "i" } },
    ];
  }
  //Récupérer total et données paginées
  const total = await Owner.countDocuments(filter);
  const owners = await Owner.find(filter)
    .sort({ [sortField]: sortOrder })
    .skip(skip)
    .limit(limit)
    .lean();

  //Réponse
  res.status(200).json({
    error: false,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    totalOwners: total,
    owners,
  });
});

const getOwner = asyncHandler(async (req, res) => {
  try {
    // Vérifier si l'ID est valide (MongoDB ObjectId)
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: true,
        message: "ID de propriétaire invalide",
      });
    }

    // Trouver le propriétaire par son ID
    const owner = await Owner.findById(req.params.id).select("-password"); // Exclure le mot de passe

    // Si le propriétaire n'est pas trouvé
    if (!owner) {
      return res.status(404).json({
        error: true,
        message: "Propriétaire non trouvé",
      });
    }

    // Si le propriétaire est trouvé, renvoyer les détails
    res.status(200).json({
      error: false,
      owner,
    });
  } catch (e) {
    console.error(e); // Pour le débogage
    res.status(500).json({
      error: true,
      message:
        "Une erreur s'est produite lors de la récupération du propriétaire.",
    });
  }
});

const profile = asyncHandler(async (req, res) => {
  try {
    // Vérification de l'existence de l'ID de l'utilisateur
    if (!req.owner || !req.owner._id) {
      return res.status(400).json({
        error: true,
        message: "ID de propriétaire non trouvé dans la session.",
      });
    }

    // Recherche du propriétaire par son ID
    const owner = await Owner.findById(req.owner._id).select("-password"); // Exclure le mot de passe

    // Si le propriétaire n'est pas trouvé
    if (!owner) {
      return res.status(404).json({
        error: true,
        message: "Propriétaire non trouvé.",
      });
    }

    // Si le propriétaire est trouvé, renvoyer ses informations
    res.status(200).json({
      error: false,
      owner,
    });
  } catch (e) {
    console.error(e); // Pour le débogage
    res.status(500).json({
      error: true,
      message:
        "Une erreur s'est produite lors de la récupération du profil du propriétaire.",
    });
  }
});

// controllers/ownerController.js

const updateOwner = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    const { name, username, role, isLocked } = req.body;
    // Vérifier si l'ID est valide
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: true,
        message: "ID de propriétaire invalide",
      });
    }

    // Vérifier si le propriétaire existe
    let owner = await Owner.findById(id);
    if (!owner) {
      return res.status(404).json({
        error: true,
        message: "Propriétaire non trouvé",
      });
    }

    // Validation du rôle si fourni
    if (role && !["admin", "operateur"].includes(role)) {
      return res.status(400).json({
        error: true,
        message:
          "Le rôle spécifié est invalide. Choisissez entre 'admin' et 'operateur'.",
      });
    }

    // Mise à jour des champs autorisés
    if (name) owner.name = name;
    if (username) owner.username = username;
    if (role) owner.role = role;
    if (typeof isLocked !== "undefined") owner.isLocked = isLocked;

    // Sauvegarder les modifications
    await owner.save();

    // Renvoyer la réponse (sans password)
    const { password, ...ownerData } = owner._doc;

    res.status(200).json({
      error: false,
      message: "Propriétaire mis à jour avec succès",
      owner: ownerData,
    });
  } catch (e) {
    console.error("Erreur updateOwner:", e);
    res.status(500).json({
      error: true,
      message:
        "Une erreur s'est produite lors de la mise à jour de l'utilisateur.",
    });
  }
});

const blockOwner = asyncHandler(async (req, res) => {
  const { role } = req.owner;

  if (role !== "admin") {
    return res.status(403).json({
      error: true,
      message: "Seul un administrateur peut bloquer un propriétaire",
    });
  }

  const owner = await Owner.findById(req.params.id);

  if (!owner) {
    return res.status(404).json({
      error: true,
      message: "Propriétaire non trouvé",
    });
  }

  const newStatus = !owner.isLocked;
  const updated = await Owner.findByIdAndUpdate(
    req.params.id,
    { isLocked: newStatus },
    { new: true }
  );

  res.status(200).json({
    error: false,
    message: `Le compte de l'utilisateur a été ${
      newStatus ? "bloqué" : "débloqué"
    }`,
    updated,
  });
});

module.exports = {
  addOwner,
  loginOwner,
  getAllOwners,
  getOwner,
  blockOwner,
  profile,
  fetchAllOwners,
  updateOwner,
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};
