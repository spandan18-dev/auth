import express from 'express'
import dotenv from 'dotenv'; dotenv.config()
import connectdb from './config/db.js'
import { join } from 'path';
import cookieparser from 'cookie-parser'

// Routes
import homeroute from './routes/home.route.js'
import userroute from './routes/user.route.js'



const app = express()

const port = process.env.PORT
const url = process.env.MONGODB_URL
connectdb(url)

// middlewares
app.set("view engine","ejs")
app.set(join(process.cwd(),"views"))
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieparser())


app.use('/home',homeroute)
app.use('/',userroute)

app.listen(port,()=>{
    console.log(`server up ! http://localhost:${port}`)
})