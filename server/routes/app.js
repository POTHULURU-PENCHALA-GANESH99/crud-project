const express = require("express");
const cors =require("cors");
const app =express();
const userroute =require("./userroute");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/users",userroute);

module.exports = app;