import User from "../models/userModel.js"

export const createUser =  async (req,res) => {
    try {
    
        const {name,email, password} = req.body
        const newUser =  await User.create({
            name,
            email,
            password
        })
        res.status(201).json({
            message : "User Created Succcessfully",
            newUser
        })
    } catch (error) {
        console.log(`error in create user ctrl : ${error}`)
        res.status(400).json({
            message : "User Not Created",
            error
        })
    }
}