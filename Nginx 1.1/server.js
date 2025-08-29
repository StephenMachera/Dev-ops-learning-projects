import express from "express";
import bodyParser from "body-parser";


const app=express();

const port=3000;
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));
const replica=process.env.APP_NAME

app.get("",(req,res)=>{
    try {
        console.log(`Request received at ${new Date().toISOString()} on ${replica}`);
        res.render("home.ejs");
    } catch (err) {
        console.log(err)
    }
});




app.listen(port,()=>{
    console.log(`the ${replica} is listening on port ${port}`)
});