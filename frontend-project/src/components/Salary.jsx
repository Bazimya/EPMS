import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";


function Salary() {

const [employeeNumber,setEmployeeNumber]=useState("");
const [departmentCode,setDepartmentCode]=useState("");
const [month,setMonth]=useState("");
const [grossSalary,setGrossSalary]=useState("");
const [totalDeduction,setTotalDeduction]=useState("");
const [netSalary,setNetSalary]=useState("");

const [editId, setEditId] = useState(null);
const [isEditing, setIsEditing] = useState(false);

const [salary,setSalary]=useState([]);


const addSalary = async() => {
  console.log("clicked")
  try {
    const response = await axios.post(
      "http://localhost:3000/salary",
      {employeeNumber, departmentCode, month, grossSalary, totalDeduction, netSalary}
    )
    alert(response.data)
    fetchSalary();
    setEmployeeNumber("");
    setDepartmentCode("");
    setMonth("");
    setGrossSalary("");
    setTotalDeduction("");
    setNetSalary("")
  } catch (err) {
    console.log(err)
  }
}

const fetchSalary = async() => {
  try {
    const response = await axios.get(
      "http://localhost:3000/salary"
    )
    setSalary(response.data)
  } catch (err) {
    console.log(err)
  }
}

const deleteSalary = async(salaryId) => {
  try {
    const response = await axios.delete(
      `http://localhost:3000/salary/${salaryId}`
    )
    alert(response.data)
    fetchSalary()
  } catch (err) {
    console.log(err)
  }
}


const updateSalary = async() => {
  try {
    const response = await axios.put(
      `http://localhost:3000/salary/${editId}`,
      {employeeNumber, departmentCode, month, grossSalary, totalDeduction, netSalary}
    )
      alert(response.data)
    fetchSalary();
    setEmployeeNumber("");
    setDepartmentCode("");
    setMonth("");
    setGrossSalary("");
    setTotalDeduction("");
    setNetSalary("");
    setEditId(null);
    setIsEditing(false);
  } catch (err) {
    console.log(err)
  }
}

const edit = (salary) => {
  setEmployeeNumber(salary.employeeNumber);
    setDepartmentCode(salary.departmentCode);
    setMonth(salary.month);
    setGrossSalary(salary.grossSalary);
    setTotalDeduction(salary.totalDeduction);
    setNetSalary(salary.netSalary);
    setEditId(salary.salaryId);
    setIsEditing(true);
}



useEffect(() => {
  fetchSalary();
}, [])


return(
<>
<Navbar />


  <div className="max-w-4xl mx-auto p-6">

  <h1 className="text-3xl font-bold mb-6">
    SALARY 
  </h1>

  <div className="grid md:grid-cols-2 gap-4">

    <input
      type="number"
      placeholder="enter employee number"
      value={employeeNumber}
       onChange={(e) => setEmployeeNumber(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="text"
      placeholder="enter department code"
      value = {departmentCode}
      onChange={(e) => setDepartmentCode(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="date"
      value = {month}
      onChange={(e) => setMonth(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="number"
      placeholder="enter gross salary"
      value = {grossSalary}
      onChange={(e) => setGrossSalary(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="number"
      placeholder="enter total deduction"
      value = {totalDeduction}
      onChange={(e) => setTotalDeduction(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="number"
      placeholder="enter net salary"
      value={netSalary}
      onChange={(e) => setNetSalary(e.target.value)}
      className="border p-2 rounded"
    />

  </div>

  <button
    className="mt-5 bg-blue-600 text-white px-4 py-2 rounded" onClick={isEditing? updateSalary : addSalary}
  >
    {isEditing? "UPDATE SALARY" : " ADD SALARY"}
  </button>


 <table className="mt-10 border w-full">
          <thead>
            <tr>
              <th>EMPLOYEE NUMBER</th>
              <th>DEPARTMENT CODE</th>
              <th>MONTH</th>
              <th>GROSS SALARY</th>
              <th>TOTAL DEDUCTION</th>
              <th>NET SALARY</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {salary.map((salary) => (
              <tr key={salary.salaryId}>
                <td>{salary.employeeNumber}</td>
                <td>{salary.departmentCode}</td>
                <td>{salary.month}</td>
                <td>{salary.grossSalary}</td>
                <td>{salary.totalDeduction}</td>
                <td>{salary.netSalary}</td>
                <td>
                    <button
    className="mt-5 bg-blue-600 text-white px-4 py-2 rounded" onClick={() => edit(salary)}
  >
    EDIT
  </button> ||
    <button
    className="mt-5 bg-red-600 text-white px-4 py-2 rounded" onClick={() => deleteSalary(salary.salaryId)}
  >
    DELETE
  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
</div>
</>
)
}

export default Salary;