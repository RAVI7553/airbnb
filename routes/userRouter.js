//core module
const path = require("path");

//external module
const express = require("express");
const userRouter = express.Router();

//Local module
const { houseName } = require("./hostRouter");

userRouter.get("/", (req, res, next) => {
  console.log("this is house name in the userRouter ", houseName);
  res.sendFile(path.join(__dirname, "../", "views", "home.html"));
});

module.exports = userRouter;
