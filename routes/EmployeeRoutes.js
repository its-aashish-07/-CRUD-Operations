const EmployeeRouter = require("express").Router();
const { encoder } = require("../middleware/index");
const {
  homePage,
  createPage,
  storePage,
  deletePage,
  editPage,
  updatePage,
} = require("../controllers/EmployeeController");

EmployeeRouter.get("", homePage);
EmployeeRouter.get("/create", createPage);
EmployeeRouter.post("/store", encoder, storePage);
EmployeeRouter.get("/delete/:_id", deletePage);
EmployeeRouter.get("/edit/:_id", editPage);
EmployeeRouter.post("/update/:_id",encoder,updatePage);

module.exports = EmployeeRouter;
