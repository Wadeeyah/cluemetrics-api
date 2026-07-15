require("dotenv").config();


const express = require("express");

const cors = require("cors");


const shopifyRoutes = require("./routes/shopify");



const app = express();



app.use(cors());

app.use(express.json());



app.get("/",(req,res)=>{

    res.send(
        "InsightFlow API is running"
    );

});



app.use(
    "/api/shopify",
    shopifyRoutes
);



const PORT = process.env.PORT || 3000;



app.listen(PORT,()=>{

    console.log(
        `Server running on port ${PORT}`
    );

});