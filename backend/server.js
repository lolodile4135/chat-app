import  express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js"
import messagesRoutes from "./routes/message.routes.js"
import connect2mongodb from "./db/connect2Mongodb.js";
import userRoutes from "./routes/user.routes.js";

const app=express();
dotenv.config();
app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

const port =process.env.PORT || 5000;

app.get('/',(req,res)=>{
    res.send("hello world");
})

app.use('/api/auth',authRoutes)
app.use('/api/messages',messagesRoutes);
app.use('/api/users',userRoutes);

   

app.listen(port,()=>{
    connect2mongodb();
    console.log(`listening at ${port}...`);
   
    
})
