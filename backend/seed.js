const mongoose =
    require("mongoose");

const dotenv =
    require("dotenv");

const Expert =
    require("./models/Expert");

dotenv.config();

mongoose
    .connect(
        process.env.MONGO_URI,
    )
    .then(async () => {

        await Expert.deleteMany();

        await Expert.insertMany([
            {
                name:
                    "John Doe",

                category:
                    "Fitness",

                experience: 5,

                rating: 4.8,

                bio:
                    "Certified fitness trainer",

                image:
                    "https://randomuser.me/api/portraits/men/32.jpg",

                slots: [
                    {
                        date:
                            "2026-05-10",

                        times: [
                            "10:00 AM",
                            "11:00 AM",
                            "12:00 PM",
                        ],
                    },
                ],
            },

            {
                name:
                    "Sarah Wilson",

                category:
                    "Nutrition",

                experience: 7,

                rating: 4.9,

                bio:
                    "Nutrition specialist",

                image:
                    "https://randomuser.me/api/portraits/women/44.jpg",

                slots: [
                    {
                        date:
                            "2026-05-11",

                        times: [
                            "2:00 PM",
                            "3:00 PM",
                        ],
                    },
                ],
            },

            {
                name:
                    "Michael Lee",

                category:
                    "Career Coach",

                experience: 6,

                rating: 4.7,

                bio:
                    "Career mentoring expert",

                image:
                    "https://randomuser.me/api/portraits/men/55.jpg",

                slots: [
                    {
                        date:
                            "2026-05-12",

                        times: [
                            "4:00 PM",
                            "5:00 PM",
                        ],
                    },
                ],
            },
        ]);

        console.log(
            "Dummy experts inserted",
        );

        process.exit();

    })
    .catch(err => {
        console.log(err);
    });