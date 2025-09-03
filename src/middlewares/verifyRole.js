// middlewares/verifyRole.js

const verifyRole = (...allowedRoles) => {
    return (req, res, next) => {
        const { role } = req.owner

        if (!allowedRoles.includes(role)) {
            return res.status(403).json({
                error: true,
                message: "Accès interdit : vous n'avez pas les permissions nécessaires."
            })
        }

        next()
    }
}

module.exports = verifyRole