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

// get all users

export const getAllUsers =  async (req,res) => {
    try {
        const users = await User.find({})
        res.status(200).json({
            success :true,
            totalUsers : users.length,
            users
        })
    } catch (error) {
        console.log(`error in get all user ctrl : ${error}`)
        res.status(400).json({
            message : "get all user error",
            error
        })
    }
}

// GET SINGLE USER
export const getSingleUser = async(req,res)=>{
    try {
        const user =  await User.findById(req.params.id)
        if(user){
            res.status(200).json({
                success : true,
                user
            })
        }
        else{
            res.status(400).send('User Not Found')
        }
    } catch (error) {
        console.log(`error in getting single user ctrl : ${error}`)
        res.status(400).json({
            message : "error in getting single user",
            error
        })
    }
}

// Update user
export const updateUser =  async(req,res)=>{
    const user = await User.findById(req.params.id)

    if(user){
        user.name = req.body.name || user.name
        user.email = req.body.email || user.email
        if(req.body.password){
            user.password =  req.body.password
        }
        const updatedUser = await user.save()
        res.status(201).json({
            success: true,
            updatedUser
        })
    }
    else{
        res.status(400).send('User Not Found')
    }
}
// DELETE USER

export const deleteUser = async(req,res)=>{
    const user =  await User.findByIdAndDelete(req.params.id)

    if(user){
        res.status(200).json({
            success: true,
            message : "User Deleted"
        })
    }
    else{
        res.status(400).json({
            success : false,
            message : 'User Not Found'
        })
    }
} 