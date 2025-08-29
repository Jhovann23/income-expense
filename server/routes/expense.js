const expenseRoute = require("express").Router();
const expenseController = require("../controllers/ExpenseControllers");

expenseRoute.get("/", expenseController.getExpenses);
expenseRoute.post("/", expenseController.add);
expenseRoute.delete("/:id", expenseController.delete);
expenseRoute.put("/:id", expenseController.update);

module.exports = expenseRoute;