const Router = require("express").Router()
const ExployeeRouter = require("./EmployeeRoutes")

Router.use("/",ExployeeRouter)

module.exports = Router


