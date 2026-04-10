const express = require("express");
const hbs = require("hbs");
require("./db-connect.js")

const Router = require("./routes/Router");

const app = express();
app.set("view engine", "hbs");
hbs.registerPartials("./views/partials");

app.use("", Router);

app.listen(8000, () =>
  console.log(`Server is Running at http://localhost:8000`),
);
