const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const Account = require("../models/account");
const OwnerAccount = require('../models/owner')


// Fonction utilitaire pour savoir si on a changé de jour
function isTokenExpiredToday(decoded) {
    const tokenDate = new Date(decoded.iat * 1000); // iat = Issued At
    const now = new Date();

    // On compare uniquement l'année, le mois et le jour
    return (
        tokenDate.getFullYear() !== now.getFullYear() ||
        tokenDate.getMonth() !== now.getMonth() ||
        tokenDate.getDate() !== now.getDate()
    );
}

const auth = asyncHandler(async(req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Vérification : si jour différent => token expiré
            if (isTokenExpiredToday(decoded)) {
                return res.status(401).json({
                    error: true,
                    message: "Votre session a expiré à minuit, veuillez vous reconnecter",
                });
            }

            const user = await Account.findById(decoded.id).select("-password");

            if (!user) {
                return res.status(401).json({
                    state: false,
                    message: "Utilisateur non trouvé ou non autorisé",
                });
            }

            req.user = user;
            next();
        } catch (e) {
            return res.status(401).json({
                error: true,
                message: "Token invalide ou expiré, veuillez vous reconnecter",
            });
        }
    } else {
        return res.status(401).json({
            error: true,
            message: "Aucun token fourni, accès refusé",
        });
    }
});

const isPromoter = asyncHandler(async(req, res, next) => {
    if (!req.user || !req.user.isPromoter) {
        return res.status(403).json({
            state: false,
            message: "Accès réservé aux administrateurs",
        });
    }
    next();
});

const protect = asyncHandler(async(req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];
            console.log("token cote back: ", token)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log("decoder token: ", decoded)

            // Vérification : si jour différent => token expiré
             if (isTokenExpiredToday(decoded)) {
                return res.status(401).json({
                    error: true,
                    message: "Votre session a expiré à minuit, veuillez vous reconnecter",
                });
            } 

            const owner = await OwnerAccount.findById(decoded.id).select("-password");
            console.log("owner token : ", owner)

            if (!owner) {
                return res.status(401).json({
                    state: false,
                    message: "Utilisateur non trouvé ou non autorisé",
                });
            }

            req.owner = owner;
            next();
        } catch (e) {
            return res.status(401).json({
                error: true,
                message: "Token invalide ou expiré, veuillez vous reconnecter",
            });
        }
    } else {
        return res.status(401).json({
            error: true,
            message: "Aucun token fourni, accès refusé",
        });
    }
} )


module.exports = { auth, isPromoter, protect };