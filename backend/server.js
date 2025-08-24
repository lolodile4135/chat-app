// import  express from "express";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import authRoutes from "./routes/auth.routes.js"
// import messagesRoutes from "./routes/message.routes.js"
// import connect2mongodb from "./db/connect2Mongodb.js";
// import userRoutes from "./routes/user.routes.js";
// import cors from 'cors'
// import protectRoute from "./middleware/protect.route.js";

// const app=express();
// // app.use(cors({
// //     origin: 'http://localhost:3000', // Replace with your frontend's URL
// //     methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed methods
// //     credentials: true // If you're using cookies
// // }));
// app.use(cors())


// dotenv.config();
// app.use(express.json());

// app.use(cookieParser())
// app.use(express.urlencoded({ extended: true }));

// const port =process.env.PORT || 5000;


// app.use('/api/auth',authRoutes)
// app.use('/api/messages',messagesRoutes);
// app.use('/api/users',userRoutes);

   

// app.listen(port,()=>{
//     connect2mongodb();
//     console.log(`listening at ${port}...`);
   
    
// })

// server.js (or index.js)
import dotenv from "dotenv";
dotenv.config(); // ✅ Must be first

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import messagesRoutes from "./routes/message.routes.js";
import connect2mongodb from "./db/connect2Mongodb.js";
import userRoutes from "./routes/user.routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const port = process.env.PORT || 5000;

app.use('/api/auth', authRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/users', userRoutes);

app.listen(port, () => {
    connect2mongodb();
    console.log(`Listening at ${port}...`);
});
