const ActivityLog = require('../models/activityLog');

const logActivity = async({ userId = null, action, description, ip = null }) => {
    try {
        await ActivityLog.create({
            userId,
            action,
            description,
            ip,
            targetModel,
            targetId,
            changes,
            userAgent: req.headers["user-agent"]
        });
    } catch (error) {
        console.error("Erreur lors de l'enregistrement du log :", error.message);
    }
};

module.exports = logActivity;