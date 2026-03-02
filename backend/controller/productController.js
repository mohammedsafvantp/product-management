const productdetails = require('../model/productModel')

exports.addProductController = async (req, res) => {
    console.log("Inside addProductController ");

    const { productname, description, price, category, createdBy } = req.body
    console.log(productname, description, price, category, createdBy);
    

    try {
        const existingProduct = await productdetails.findOne({ category })
        if (existingProduct) {
            res.status(403).json("Product already registered!")
        }
        else {
            const result = new productdetails({productname, description, price, category, createdBy })
            await result.save()
            res.status(200).json(result)
        }

    }
    catch (err) {
        res.status(401).json(err)
    }

}

exports.updateProductController = async (req, res) => {
    const { id } = req.params
    console.log(id);
    console.log(req.body);

    const { productname, description, price, category, createdBy  } = req.body

    try {
        const existingProduct = await productdetails.find({ category })
        console.log(existingProduct);

        if (existingProduct) {
            const result = await productdetails.findOneAndUpdate({id: id }, { productname, description, price, category, createdBy  }, { new: true })
            console.log(result);

            if (result) {
                res.status(200).json(result)
            }
            else {
                res.status(403).json("error")
            }
        }
        else {
            res.status(404).json("Product not found")
        } 
    }
    catch (err) {
        res.status(401).json(err)
    }
}


exports.ViewAllProductController = async (req, res) => {
    console.log("Inside ViewAllProductController");
    try {
        const result = await productdetails.find()
        if (result) {
            res.status(200).json(result)
        }
        else {
            res.status(404).json("No Product Found")
        }



    } catch (err) {
        res.status(401).json(err)

    }

}