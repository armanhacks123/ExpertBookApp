const mongoose = require("mongoose");

const bookingSchema =
    new mongoose.Schema(
        {
            expertId: {
                type:
                    mongoose.Schema.Types
                        .ObjectId,
                ref: "Expert",
            },

            name: String,

            email: String,

            phone: String,

            date: String,

            time: String,

            notes: String,

            status: {
                type: String,
                default: "Pending",
            },
        },
        {
            timestamps: true,
        },
    );

bookingSchema.index(
    {
        expertId: 1,
        date: 1,
        time: 1,
    },
    {
        unique: true,
    },
);

module.exports =
    mongoose.model(
        "Booking",
        bookingSchema,
    );