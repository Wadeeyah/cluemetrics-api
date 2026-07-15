const express = require("express");

const router = express.Router();


const {
    install,
    callback

}=require("../controllers/shopifyController");



router.get(
    "/install",
    install
);



router.get(
    "/callback",
    callback
);



module.exports = router;