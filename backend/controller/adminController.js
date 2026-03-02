const users = require('../model/adminModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    console.log("Inside registerUser");

    const { name, email, password, role } = req.body
    const encryptedPassword = await bcrypt.hash(password, 10)
    console.log(encryptedPassword);

    try {
        const existingUser = await users.findOne({ email })
        console.log(existingUser);
        
        if (existingUser) {
            res.status(406).json("User Already Exists!!")

        }
        else {
            const result = new users({ name, email, password: encryptedPassword,role })
            await result.save()
            res.status(200).json(result)


        }

    } catch (err) {
        res.status(401).json(err)
    }

}


exports.loginUserController = async (req, res) => {
    console.log("Inside LoginUserController");
    const { email, password } = req.body

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const isCorrectPassword = await bcrypt.compare(password, existingUser.password)
            if (isCorrectPassword) {
                const token = jwt.sign({ userId: existingUser._id }, process.env.JWT_PASSWORD)
                console.log(token);
                res.status(200).json({ token, user: existingUser })
            }
            else {
                res.status(403).json("Invalid Password")
            }
        }
        else {
            res.status(404).json("No user found for this email")
        }

    } catch (err) {
        res.status(401).json(err)
    }

}