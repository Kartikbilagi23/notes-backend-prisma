const express=require("express")
const cors=require("cors")
const app=express()
const authRoutes=require("./routes/auth.routes")
const noteRoutes=require("./routes/note.routes")
app.use(cors())
app.use(express.json())


app.use("/auth",authRoutes)
app.use("/api/notes",noteRoutes)
app.use("/api/test",require("./routes/test.sql"))
module.exports=app;

