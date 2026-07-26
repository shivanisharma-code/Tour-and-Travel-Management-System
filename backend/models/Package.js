const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({

    title:String,

    destination:String,

    duration:String,

    price:Number,

    image:String,

    description:String

});

module.exports = mongoose.model("Package",packageSchema);