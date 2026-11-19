import mongoose, { connection, mongo } from "mongoose"

const DBconnect = async()=>{
  try{
    mongoose.connect("mongodb://localhost:27017/app")
    console.log("Database connect successfully:")
  }
  catch{
    console.log("error in connection")
  }
}

export default DBconnect;