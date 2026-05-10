const Expert = require("../models/Expert");

const getExperts = async (req, res) => {

    try {

        const experts = await Expert.find();

        res.json({
            experts,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });
    }
};

const getExpertById = async (
    req,
    res,
) => {

    try {

        const expert = await Expert.findById(
            req.params.id,
        );

        res.json(expert);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });
    }
};

module.exports = {
    getExperts,
    getExpertById,
};