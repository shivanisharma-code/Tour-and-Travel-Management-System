const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    packageName: {
        type: String,
        required: true
    },

    travelDate: {
        type: String,
        required: true
    },

    travelers: {
        type: Number,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Booking", bookingSchema);