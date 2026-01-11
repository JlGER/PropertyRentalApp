// importing mongoose
const mongoose = require("mongoose");
// import random data from data.js
const initData = require("./data.js");
// import schema 
const Listing = require("../models/listing.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(()=>{
    console.log("connected to DB");
  })
  .catch(err=>{
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async()=>{
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "694a6880b45deac99e3356b9"
  }));
  await Listing.insertMany(initData.data);
  console.log("Data was initialized");
};

initDB();