const express=require("express")
const prisma=require("../config/prisma")
const router=express.Router();

router.get("/sql-test",async (req,res) => {
    try {
        const result=await prisma.$queryRaw`SELECT 1`;
        res.json({message:"Postgresql connected",result});
    } catch (error) {
        res.status(400).json({error:error.message})      
    }
})

module.exports=router;