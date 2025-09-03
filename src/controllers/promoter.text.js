const getAllPromoters = asyncHandler(async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const skip = (page - 1) * limit;
        const total = await Promoter.countDocuments();

        const promoters = await Promoter.find().skip(skip).limit(limit);

        res.status(200).json({
            error: false,
            page,
            totalPages: Math.ceil(total / limit),
            totalPromoters: total,
            promoters,
        });
    } catch (e) {
        res.status(500).json({
            error: true,
            message: e.message,
        });
    }
});