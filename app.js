const employees = require("./db/employees");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send(`<h1>Hello employees</h1>`);
});

app.get("/employees", (req, res) => {
  const employeeList = employees
    .map((employee) => `<li>${employee.name}</li>`)
    .join("");
  res.send(`<ul>${employeeList}</ul>`);
});

app.get("/employees/random", (req, res) => {
  const getRandomEmployee = () => {
    const randomEmployee = Math.floor(Math.random() * employees.length);
    return employees[randomEmployee];
  };

  const employee = getRandomEmployee();
  res.send(`<h2>${employee.name}</h2>`);
});

app.get("/employees/:id", (req, res) => {
  const getEmployeeById = (id) =>
    employees.find((employee) => employee.id === id);
  const employee = getEmployeeById(parseInt(req.params.id));
  if (employee) {
    res.send(`<h2>${employee.name}</h2>`);
  } else {
    res.status(404).send("Employee not found");
  }
});

app.listen(3000, () => {
  console.log("Server is running");
});
