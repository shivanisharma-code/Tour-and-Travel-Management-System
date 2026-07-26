const Package=require("../models/Package");

const getPackages=async(req,res)=>{

const packages=await Package.find();

res.json(packages);

};

module.exports={getPackages};