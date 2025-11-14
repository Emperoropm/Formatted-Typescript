import {response, Router} from "express";
import {ProductController} from "../controllers/product.controller";
import { request } from "http";
const router=Router();

let productController=new ProductController();

router.post("/",(request,response)=>{
    productController.insertProduct(request,response);

});

router.get("/",(request,response)=>{
productController.getProduct(request,response);
});

router.get("/:id",(request,response)=>{
productController.getProductById(request,response);
});

router.patch("/",(request,response)=>{
productController.updateProduct(request,response);
});

router.delete("/:id",(request,response)=>{
productController.deleteProduct(request,response);
});


router.post("/",(request,response)=>{

});



export default router;

