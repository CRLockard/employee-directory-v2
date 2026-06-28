import express, { response } from "express";
import { getEmployee, getEmployees, getRandomEmployee } from "#db/employees";
import employeesRouter from "./routers/employeeRouter";

const app = express();
export default app;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeesRouter);

app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).send("There was an error");
});
