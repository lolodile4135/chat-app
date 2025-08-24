// import mongoose from "mongoose";
// const connect2mongodb=async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI)
//     console.log("CONNECTED TO MONGO");
    
//   } catch (error) {
//     console.log("Error connecting to database",error.message);
//   }
// }

// export default connect2mongodb;
import mongoose from "mongoose";

const connect2mongodb = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in .env");
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ CONNECTED TO MONGO");
  } catch (error) {
    console.error("❌ Error connecting to database:", error.message);
  }
};

export default connect2mongodb;
