import express from 'express'
import { createUser, deleteUser, getAllUsers, getSingleUser, updateUser } from '../controllers/userCtrl.js'

const userRoute =  express.Router()

// CREATE NEW USER
userRoute.post('/create-user', createUser)

// GET ALL USERS
userRoute.get('/get-users', getAllUsers)

// GET SINGLE USER
userRoute.get('/single/:id', getSingleUser)

// UPDATE USER
userRoute.put('/update-user/:id', updateUser)

// DELETE USER
userRoute.delete('/delete-user/:id', deleteUser)


export default userRoute