const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


app.post("/departments", (req, res) => {
  const {
    departmentCode,
    departmentName,
    grossSalary
  } = req.body;

  const sql =
    "INSERT INTO department VALUES (?,?,?)";

  db.query(
    sql,
    [departmentCode, departmentName, grossSalary],
    (err) => {
      if (err) {
        return res.status(500).send(err);
      }

      res.send("Department Added");
    }
  );
});

app.get("/departments", (req, res) => {
  const sql = "SELECT * FROM department";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.json(result);
  });
});






app.post("/employees", (req, res) => {
  const {
    firstName,
    lastName,
    position,
    address,
    telephone,
    gender,
    hiredDate,
    departmentCode
  } = req.body;

  const sql = `
    INSERT INTO employee
    (
      firstName,
      lastName,
      position,
      address,
      telephone,
      gender,
      hiredDate,
      departmentCode
    )
    VALUES (?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      firstName,
      lastName,
      position,
      address,
      telephone,
      gender,
      hiredDate,
      departmentCode
    ],
    (err) => {
      if (err) {
        console.log(err)
        return res.status(500).send(err);
      } else {
        res.send("Employee Added");
      }
    }
  );
});

app.get("/employees", (req, res) => {
  db.query(
    "SELECT * FROM employee",
    (err, result) => {
      if (err) return res.status(500).send(err);

      res.json(result);
    }
  );
});




app.post("/salary", (req, res) => {
  const {
    employeeNumber,
    departmentCode,
    month,
    grossSalary,
    totalDeduction,
    netSalary
  } = req.body;

  const sql = `
    INSERT INTO salary
    (
      employeeNumber,
      departmentCode,
      month,
      grossSalary,
      totalDeduction,
      netSalary
    )
    VALUES (?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      employeeNumber,
      departmentCode,
      month,
      grossSalary,
      totalDeduction,
      netSalary
    ],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).send(err);
      }

      res.send("Salary Added");
    }
  );
});


app.get("/salary", (req, res) => {
  db.query(
    "SELECT * FROM salary",
    (err, result) => {
      if (err) return res.status(500).send(err);

      res.json(result);
    }
  );
});


app.delete("/salary/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM salary WHERE salaryId=?",
    [id],
    (err) => {
      if (err) return res.status(500).send(err);

      res.send("Salary Deleted");
    }
  );
});


app.put("/salary/:id", (req, res) => {
  const id = req.params.id;

  const {
    month,
    grossSalary,
    totalDeduction,
    netSalary
  } = req.body;

  const sql = `
    UPDATE salary
    SET
      month=?,
      grossSalary=?,
      totalDeduction=?,
      netSalary=?
    WHERE salaryId=?
  `;

  db.query(
    sql,
    [
      month,
      grossSalary,
      totalDeduction,
      netSalary,
      id
    ],
    (err) => {
      if (err) return res.status(500).send(err);

      res.send("Salary Updated");
    }
  );
});



app.get("/report", (req,res)=>{

  const sql = `
  SELECT
  employee.firstName,
  employee.lastName,
  employee.position,
  department.departmentName,
  salary.netSalary

  FROM salary

  INNER JOIN employee
  ON salary.employeeNumber =
  employee.employeeNumber

  INNER JOIN department
  ON salary.departmentCode =
  department.departmentCode
  `;

  db.query(sql,(err,result)=>{
    if(err){
      return res.status(500).send(err);
    }

    res.json(result);
  });

});



app.post("/login",(req,res)=>{

  const {username,password} = req.body;

  const sql =
  "SELECT * FROM users WHERE username=? AND password=?";

  db.query(
    sql,
    [username,password],
    (err,result)=>{

      if(err){
        return res.status(500).send(err);
      }

      if(result.length > 0){
        res.send("success");
      }else{
        res.send("invalid");
      }

    }
  );
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});