require("dotenv").config();


exports.install = (req,res)=>{

    const shop = req.query.shop;


    if(!shop){
        return res.status(400).send("Missing Shopify store");
    }


    const installUrl =
    `https://${shop}/admin/oauth/authorize`+
    `?client_id=${process.env.SHOPIFY_API_KEY}`+
    `&scope=${process.env.SHOPIFY_SCOPES}`+
    `&redirect_uri=${process.env.SHOPIFY_REDIRECT_URI}`;


    res.redirect(installUrl);

};



exports.callback = async(req,res)=>{


    const {
        shop,
        code
    } = req.query;


    if(!shop || !code){

        return res.status(400)
        .send("Missing Shopify callback data");

    }



    /*
       Next step:
       Exchange code for permanent access token
       Save store + token in Supabase
    */


    res.send({

        message:"Shopify callback received",

        shop,
        code

    });


};