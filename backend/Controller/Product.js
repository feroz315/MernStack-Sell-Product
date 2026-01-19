import ProductItem from "../Modal/ProductScheme.js";

import { products } from "../Products.js";



//create all products

const createProduct = async( req,res ) => {
    const createProducts = new ProductItem(req.body);
    try {
        const Items = await createProducts.save()
        res.status(200).json(Items);              
    } catch (error) {
        res.status(400).json(error);
        
    }
};  

// get all products api
const getAllProducts = async (req, res) => {
    try {
        console.log("all products", req.query)
        if(req.query.id){
           const filterdata = products.filter((product) => product.id == req.query.id);    
            return res.send(filterdata);
            
         }
          res.send(products);


        // await ProductItem.deleteMany();           
        const Items = await ProductItem.create(products)
        res.status(200).json({
            message: "Successfully Connect",

        })

        // const DataAPI = await ProductItem.find({})
        // res.status(200).json({ DataAPI });


    } catch (error) {
        res.status(400).json({
            message: error.message,
        })

    }

};


// //get all products 

// const getAllProducts = async( req,res ) => {    
//     const getproduct = await products.find({});
//     console.log("All Products");
//     res.send(getproduct);   
// }



const getSingleProduct = (req,res) => {
    const singleProduct = products.find((product) => product.id == +req.params.id) 
    console.log("singleproduct",singleProduct)
    res.send(singleProduct)

}



const getProductDetails = async(req,res) => {
try {
    const { productId } = req.body;
    
    const product = await ProductItem.findById(productId) 
        
    res.json({
        data: product,
        message: "Ok",
        success: true,
        error:  false
    });



} catch (error) {
    res.json({
        message : err?.message  || err,
        error : true,
        success : false
    })

}
}




export { createProduct, getAllProducts, getSingleProduct, getProductDetails };