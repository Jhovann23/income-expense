const incomeRoute = require("express").Router();
const incomeController = require("../controllers/IncomeControllers");

incomeRoute.get("/", incomeController.getIncomes);
incomeRoute.post("/", incomeController.add);
incomeRoute.delete("/:id", incomeController.delete);
incomeRoute.put("/:id", incomeController.update);

module.exports = incomeRoute;
