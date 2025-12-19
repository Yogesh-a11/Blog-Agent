import 'dotenv/config'
import express from 'express'
import { connectDB } from './config/db.js'
import userRouter from './routes/userRoutes.js'
import blogRouter from './routes/blogRoutes.js'

const app = express()
app.use(express.json())

connectDB()

app.use('/api/user', userRouter) 
app.use('/api/blog', blogRouter)   
  
app.listen(3000, () => {
    console.log('Server is running on port 3000')
})   