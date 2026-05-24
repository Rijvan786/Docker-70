import express from "express"

const app=express()

const PORT=3000;

app.get("/",(req,res)=>{
    res.send("hello world   ")
})

app.get("/api/data",(req,res)=>{
    const data={
        id:1,
        name:"Docker AWS",
        description:"Learning docker with AWS Deployment"
    }
    res.status(200).json(data)
})

app.get("/api/health",(req,res)=>{
    res.send("all ok Bro")
})
app.listen(PORT,()=>{
    console.log(`Server is running On  http://localhost:${PORT}`);
})
