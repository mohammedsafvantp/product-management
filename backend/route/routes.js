const  express = require("express");
const adminController=require('../controller/adminController');
const jwtMiddleWare = require('../middileware/jwtMiddileware')
const productController=require('../controller/productController')

const router=express.Router()

router.post('/register',adminController.registerUser)

router.post('/login',adminController.loginUserController)

router.post('/add-product',jwtMiddleWare,productController.addProductController)

router.put('/update-product/:id', jwtMiddleWare,productController.updateProductController)

router.get('/get-product',productController.ViewAllProductController)


module.exports=router;