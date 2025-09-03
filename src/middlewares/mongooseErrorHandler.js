const mongooseErrorHandler = (err, req, res, next) => {
    // Gestion des erreurs d'unicité MongoDB (duplicate key)
    if (err.code && err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        return res.status(400).json({
            success: false,
            message: `Le ${field} "${err.keyValue[field]}" est déjà utilisé.`
        });
    }

    // Gestion des erreurs de validation Mongoose
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(el => el.message);
        return res.status(400).json({
            success: false,
            message: errors.join(", ")
        });
    }

    // Erreur par défaut
    res.status(res.statusCode || 500).json({
        success: false,
        message: err.message || "Une erreur est survenue"
    });
};

module.exports = mongooseErrorHandler;