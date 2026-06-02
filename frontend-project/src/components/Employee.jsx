import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";



function Employee() {

const [firstName,setFirstName]=useState("");
const [lastName,setLastName]=useState("");
const [position,setPosition]=useState("");
const [address,setAddress]=useState("");
const [telephone,setTelephone]=useState("");
const [gender,setGender]=useState("");
const [hiredDate,setHiredDate]=useState("");
const [departmentCode,setDepartmentCode]=useState("");

const [employees,setEmployees]=useState([]);

const addEmployee = async() => {
  console.log("clicked")
  try {
    const response = await axios.post(
      "http://localhost:3000/employees",
      {firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode}
    )
    alert(response.data)
    fetchEmployee();
    setFirstName("");
    setLastName("");
    setPosition("");
    setAddress("");
    setTelephone("");
    setGender("");
    setHiredDate("");
    setDepartmentCode(""); 
  } catch (err) {
    console.log(err)
  }
}

const fetchEmployee = async() => {
  try {
    const response = await axios.get(
      "http://localhost:3000/employees"
    )
    setEmployees(response.data)
  } catch (err) {
    console.log(err)
  }
}

useEffect(() => {
  fetchEmployee();
}, [])

  return (
<>
<Navbar />


    <div className="max-w-4xl mx-auto p-6">

  <h1 className="text-3xl font-bold mb-6">
    Employee Registration
  </h1>

  <div className="grid md:grid-cols-2 gap-4">

    <input
      type="text"
      placeholder="First Name"
      value={firstName}
       onChange={(e) => setFirstName(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="text"
      placeholder="Last Name"
      value = {lastName}
      onChange={(e) => setLastName(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="text"
      placeholder="Position"
      value = {position}
      onChange={(e) => setPosition(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="text"
      placeholder="Address"
      value = {address}
      onChange={(e) => setAddress(e.target.value)}
      className="border p-2 rounded"
    />

    <input
      type="text"
      placeholder="Telephone"
      value = {telephone}
      onChange={(e) => setTelephone(e.target.value)}
      className="border p-2 rounded"
    />

    <select className="border p-2 rounded" value = {gender}
      onChange={(e) => setGender(e.target.value)}>
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
    </select>

    <input
      type="date"
      value={hiredDate}
      onChange={(e) => setHiredDate(e.target.value)}
      className="border p-2 rounded"
    />

    <select className="border p-2 rounded" value = {departmentCode}
      onChange={(e) => setDepartmentCode(e.target.value)}>
      <option value="">Department</option>
      <option value="CW">Carwash</option>
      <option value="ST">Stock</option>
      <option value="MC">Mechanic</option>
      <option value="ADMS">Administration</option>
    </select>

  </div>

  <button
    className="mt-5 bg-blue-600 text-white px-4 py-2 rounded" onClick={addEmployee}
  >
    Save Employee
  </button>


 <table className="mt-10 border w-full">
          <thead>
            <tr>
              <th>FIRST NAME</th>
              <th>LAST NAME</th>
              <th>POSITITON</th>
              <th>ADDRESS</th>
              <th>TELEPHONE</th>
              <th>GENDER</th>
              <th>HIRED DATE</th>
              <th>DEPARTMENT CODE</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.employeeNumber}>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.position}</td>
                <td>{employee.address}</td>
                <td>{employee.telephone}</td>
                <td>{employee.gender}</td>
                <td>{employee.hiredDate}</td>
                <td>{employee.departmentCode}</td>
              </tr>
            ))}
          </tbody>
        </table>
</div>

</>
  )
}

export default Employee;