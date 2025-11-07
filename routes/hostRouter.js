//core module
const path = require("path");

const rootDir = require("../utils/pathUtils");

//external module
const express = require("express");
const hostRouter = express.Router();

hostRouter.get("/host/add-home", (req, res, next) => {
  console.log(req.url, req.method);
  res.sendFile(path.join(rootDir, "views", "addHome.html"));
});

const houseName = [];
hostRouter.post("/host/add-home", (req, res, next) => {
  console.log(
    "this is the content of hostrouter ",
    req.body,
    req.body.houseName
  );
  res.sendFile(path.join(rootDir, "views", "homeAdded.html"));
  houseName.push({ houseName: req.body.houseName });
  console.log("this is the array of house names ", houseName);
});

exports.hostRouter = hostRouter;
exports.houseName = houseName;
