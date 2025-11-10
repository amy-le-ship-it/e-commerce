import ProductModel from "../models/product.js"
import mongoose from "mongoose";

const ProductCreate = async(req, res) => {
    try {
        const userId =  req.params.userId;
        const {title, desc, Image_url} = req.body


        console.log("👉 userId:", req.params.userId);
        console.log("👉 req.body:", req.body);
        if (!title || !desc || !Image_url || !userId){
            return res.status(400).json({success:false, message: "All fields are required"})
        }

        const CreateProduct = new ProductModel({
            title, desc, Image_url, userId
        })

        await CreateProduct.save()
        return res.status(200).json({success:true, message: "Product Created Successfully", product: CreateProduct})

    } catch (error){
        console.log(error)
        return res.status(402).json({success:false, message: "Internal server error"})
    }
}

const UpdateProduct = async(req,res) => {
    try {
        const productId =  req.params.id;
        const {title, desc, Image_url} = req.body

        const FindProduct = await ProductModel.findById({
            _id : productId
        })

        if (!FindProduct){
            return res.status(404).json({success:false, message: "No Product Found"})
        }

        const UpdateProduct = await ProductModel.findByIdAndUpdate(
            {
                _id: productId
            },
            {
                title, desc, Image_url
            }, {new: true}
        )

        return res.status(200).json({success:true, message: "Updated Product Succesfully", product: UpdateProduct})

    } catch (error){
        console.log(error)
        return res.status(402).json({success:false, message: "Internal server error"})
    }
}

const DeleteProduct = async(req,res) => {
    try {
        const productId =  req.params.id;

        const FindProduct = await ProductModel.findById({
            _id : productId
        })

        if (!FindProduct){
            return res.status(404).json({success:false, message: "No Product Found"})
        }

        const deletedProduct = await ProductModel.findByIdAndDelete(
            {
                _id: productId
            },
        )

        return res.status(200).json({success:true, message: "Deleted Product Succesfully", product: deletedProduct})

    } catch (error){
        console.log(error)
        return res.status(402).json({success:false, message: "Internal server error"})
    }
}

const GetProduct = async (req, res) => {
  try {
    const userId = req.params.id;
    console.log("🔍 Fetching products for user:", userId);

    // ✅ Validate that it's a proper Mongo ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    // ✅ Convert to ObjectId
    const objectId = new mongoose.Types.ObjectId(userId);

    // ✅ Query for products that belong to that user
    const products = await ProductModel.find({ userId: objectId });

    if (!products.length) {
      return res.status(200).json({
        success: true,
        products: [],
        message: "No products found for this user",
      });
    }

    return res.status(200).json({ success: true, products });
  } catch (error) {
    console.error("🔥 Error fetching products:", error.message);
    console.error(error.stack);
    return res
      .status(500)
      .json({ success: false, message: error.message || "Internal server error" });
  }
};

export {ProductCreate, UpdateProduct, DeleteProduct, GetProduct}