import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function Department() {
  const [departmentCode, setDepartmentCode] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [grossSalary, setGrossSalary] = useState("");

  const [departments, setDepartments] = useState([]);

  const addDepartment = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3000/departments",
        {
          departmentCode,
          departmentName,
          grossSalary,
        }
      );

      alert(response.data);

      fetchDepartments();

      setDepartmentCode("");
      setDepartmentName("");
      setGrossSalary("");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/departments"
      );

      setDepartments(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
   <>
   <Navbar />

      <div className="p-5">
        <h1 className="text-3xl font-bold mb-5">
          Department Registration
        </h1>

        <div className="flex flex-col gap-3 max-w-md">

          <input
            type="text"
            placeholder="Department Code"
            value={departmentCode}
            onChange={(e) =>
              setDepartmentCode(e.target.value)
            }
            className="border p-2"
          />

          <input
            type="text"
            placeholder="Department Name"
            value={departmentName}
            onChange={(e) =>
              setDepartmentName(e.target.value)
            }
            className="border p-2"
          />

          <input
            type="number"
            placeholder="Gross Salary"
            value={grossSalary}
            onChange={(e) =>
              setGrossSalary(e.target.value)
            }
            className="border p-2"
          />

          <button
            onClick={addDepartment}
            className="bg-blue-500 text-white p-2"
          >
            Save Department
          </button>
        </div>

        <table className="mt-10 border w-full">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Gross Salary</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((department) => (
              <tr key={department.departmentCode}>
                <td>{department.departmentCode}</td>
                <td>{department.departmentName}</td>
                <td>{department.grossSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
  </>
  );
}

export default Department;