const mongoose=require("mongoose")

 const connetion=async()=>{

     try {
        mongoose.connect("mongodb+srv://yashbapulal:yash%40123@task.xyzwkit.mongodb.net/?retryWrites=true&w=majority&appName=task",{
            useNewUrlParser:true,
            useUnifiedTopology:true
        })
        console.log("connected db")
        
     } catch (error) {
        console.log(error, "error while connection darabase")
       process.exit(-1)
    }
 }
  
 module.exports=connetion
