require("dotenv").config();

const express = require("express");
const app = express();
const router = require('./router/router');
const bodyParser = require('body-parser');
const mongoconnect = require("./utils/database").mongoconnect;




app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));





app.use(router)

// app.use((err, req, res, next) => {
//     res.status(500).json({ message: "something went wrong" })
// })

mongoconnect(() => {
    app.listen(5000)
})


