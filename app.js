
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js"); 
const Joi = require("joi");//for obj schema validation in server side validation
const {listingSchema} = require("./schema.js")

app.use(express.static(path.join(__dirname,"public")));
app.engine("ejs",ejsMate);
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
//to pars resq data
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));



main().then((res) =>{
    console.log("connection succesful");
   
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust')
}

app.listen(port,()=>{
    console.log(`App are listening on Port ${port}`)
});

app.get("/", (req,res)=>{
    console.log("Hey i am root")
    res.send("chalu h bhai")
});

//validate fn

const  validateListing = (req,res,next)=>{
    let  (error) = listingSchema.validate(req.body)
 if(error){
    let errMsg = error.datails.map((el)=>el.message).join(",");
    throw new ExpressError(400,{errMsg})
 }else{
    next();
 }
};
// app.get("/testListing",async(req,res)=>{
//   let sampletListing = new Listing({
//     title : "My New Villa",
//     description:"By the Beach",
//     price:1200,
//     location:"Calangute,Goa",
//     country:"India",
//   });
//   await sampletListing.save();
//   console.log("sample was saved!")
//   res.send("Successful testing")
// });

//index.route
app.get("/Listings",wrapAsync(async(req,res)=>{

  const allListings = await Listing.find({});
    res.render("./listings/index.ejs",{allListings});
})
);

//new route buttonk ko click karne pr kya perform hobtata hai
app.get("/listings/new",(req,res)=>{
    res.render("./listings/new.ejs");
});


//show routes
app.get("/listings/:id",wrapAsync(async(req,res )=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/show.ejs", {listing});
}));

//create post route
app.post("/Listings",wrapAsync(async(req,res,next)=>{  
//let  {title,description,image,price,country,location} = req.body;
//let listing = req.body.listing;
//  let result = listingSchema.validate(req.body);
// console.log(result);
 const newListing= new Listing(req.body.listing);
  await newListing.save();
  //console.log(newListing);
  //console.log(listing);
res.redirect("/Listings");

})
);

//edit route
app.get("/listings/:id/edit",(async(req,res)=>{
     let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/edit.ejs",{listing});
})
);

//update route
app.put("/listings/:id", async(req,res)=>{
  let {id} = req.params;
  await Listing.findByIdAndUpdate(id,{...req.body.listing});
  res.redirect(`/listings/${id}`);
});

//delete route

app.delete("/listings/:id", wrapAsync(async(req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings")
})
);

// app.all("*",(req,res,next)=>{
//     next(new ExpressError(404,"Page not Found!"));
// });

//error handling

app.use((err,req,res,next)=>{
    let {statusCode=505,message="something went wrong!"} = err;
 // res.status(statusCode).send(message);
 res.status(statusCode).render("error.ejs",{message});
});