import express from 'express'
import morgan from 'morgan'
import colors from 'colors'
import { connectDB } from './config/db.js'
import userRoute from './routes/userRoutes.js'

// rest obj 
const app = express()

// middleware
app.use(express.json())
app.use(express.urlencoded({extended :  true}))

// db connect
connectDB()

// viewRoutes

app.get('/',(req,res)=>{
    res.send({
        success : true,
        message :  "API IS WORKING.."
    })
})

// user Routes
app.use('/api/v1/user', userRoute)

// PORT
const PORT  = 5000

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`.bgMagenta.white)
})
