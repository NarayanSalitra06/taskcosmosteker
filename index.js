    const express =require("express")
    const connetion = require("./bdconnection/dbConnection")
    const router = require("./route/user.route.js")

    const app=express()

    
   
    app.use(express.json());


    app.use("/user",router)

    connetion()

    const port=5000;

    app.listen(port,()=>{
        console.log(`user server is running on port ${port}`)
    })
