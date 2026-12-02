const express = require("express");

const app = express();

app.get("/", (_req, res) => {
  const obj =  {
    name: "Imran",
    email: "imran@gmail.com"
  }
  res.json(obj)
});

app.listen(4000, () => {
  console.log("I am listening on port 4000");
});
