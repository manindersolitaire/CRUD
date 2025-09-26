import express from 'express'
import { createUser } from '../controllers/userCtrl.js'

const userRoute =  express.Router()

// CREATE NEW USER
userRoute.post('/create-user', createUser)

export default userRoute