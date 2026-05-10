const Booking = require(
    "../models/Booking",
);

exports.createBooking =
    async (req, res) => {

        try {

            const {
                expertId,
                name,
                email,
                phone,
                date,
                time,
                notes,
            } = req.body;

            // VALIDATION

            if (
                !expertId ||
                !name ||
                !email ||
                !phone ||
                !date ||
                !time
            ) {

                return res
                    .status(400)
                    .json({
                        message:
                            "All fields required",
                    });
            }

            // CHECK EXISTING BOOKING

            const existingBooking =
                await Booking.findOne({
                    expertId,
                    date,
                    time,
                });

            if (
                existingBooking
            ) {

                return res
                    .status(400)
                    .json({
                        message:
                            "Slot already booked",
                    });
            }

            // CREATE BOOKING

            const booking =
                await Booking.create({
                    expertId,
                    name,
                    email,
                    phone,
                    date,
                    time,
                    notes,
                });

            // REALTIME SOCKET

            const io =
                req.app.get("io");

            io.emit(
                "slotBooked",
                {
                    expertId,
                    date,
                    time,
                },
            );

            res.status(201).json({
                message:
                    "Booking successful",
                booking,
            });

        } catch (err) {

            // DUPLICATE INDEX ERROR

            if (
                err.code === 11000
            ) {

                return res
                    .status(400)
                    .json({
                        message:
                            "Slot already booked",
                    });
            }

            res.status(500).json({
                message:
                    err.message,
            });
        }
    };

exports.updateBookingStatus =
    async (req, res) => {

        try {

            const booking =
                await Booking.findByIdAndUpdate(
                    req.params.id,
                    {
                        status:
                            req.body.status,
                    },
                    {
                        new: true,
                    },
                );

            res.json(booking);

        } catch (err) {

            res.status(500).json({
                message:
                    err.message,
            });
        }
    };

exports.getBookingsByEmail =
    async (req, res) => {

        try {

            const bookings =
                await Booking.find({
                    email:
                        req.query.email,
                }).populate(
                    "expertId",
                );

            res.json(bookings);

        } catch (err) {

            res.status(500).json({
                message:
                    err.message,
            });
        }
    };