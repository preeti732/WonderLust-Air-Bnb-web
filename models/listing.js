
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    image:{

        filename: {
    type: String,
    default: "defaultImage.jpg"
  },
  url: {
    type: String,
    default: "https://example.com/default.jpg"
  },

        // filename: String,
        // url: String,
        //type:String,
        //default:"c:\Users\preet\Downloads\premium_photo-1724824053144-57ac626583d9.avif ",
        //set:(v)=> v ===" " ? "c:\Users\preet\Downloads\premium_photo-1724824053144-57ac626583d9.avif " : v,
        },
    price:Number,
    location:String,
    country:String
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;