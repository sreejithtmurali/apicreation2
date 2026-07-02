const Product=require("../models/product");

const getAllProducts=async (req,res)=>{
    const products=await Product.find({});
    res.status(200).json({"status":"success","data":products});
};

const getAbout=(req,res)=>{
    res.status(200).json({"Data":"Getting About data"});
};

module.exports={getAbout,getAllProducts};