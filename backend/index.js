require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./DB/dbConnection')
const router=require('./route/routes')


const pfServer=express()
pfServer.use(cors())
pfServer.use(express.json())
pfServer.use(router)
pfServer.use('/productImages',express.static('./productImages'))

PORT=process.env.PORT||3000

pfServer.listen(PORT,()=>{
    console.log(`pfServer Running at PORT=${PORT}`);
    
})

pfServer.get('/',(req,res)=>{
    
    res.status(200).send("server running at port 3000 and waiting for client request!!!!!")
})