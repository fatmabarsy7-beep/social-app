import "dotenv/config";
import mongoose from "mongoose";
import app from "./main.js";
const port=Number(process.env.PORT||4000);
async function startServer(){
  if(!process.env.MONGODB_URL) throw new Error("MONGODB_URL is missing");
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("Database connected");
  app.listen(port,()=>console.log(`Server running on port ${port}`));
}
startServer().catch(error=>{console.error(error);process.exit(1);});
