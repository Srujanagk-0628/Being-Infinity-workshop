const express=require("express");
const app=express();
app.use(express.static("frontend"));
const port=3000||process.env.PORT;
app.listen(port,()=>{
  console.log("server is  running on http://localhost:"+port);
})