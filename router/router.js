const express = require('express');
const { icomdata, getcompanydata } = require('../controllers/companycontroller');
// const e2eemiddleware = require('../middleware/e2eemiddleware');

const router = express.Router();




router.get("/getcompanydata", getcompanydata)
router.post("/addcompanydata", icomdata ) // this is for the company data insert url end point


router.get('/', (req, res) => {
    res.send('Hello from the router!');
    console.log("this is  working");
    // res.status(200).json({message: "Hello from the router!"})
});

module.exports = router;