import {useEffect,useState} from "react";
import axios from "axios";
import Navbar from "./Navbar";


function Reports(){

  const [report,setReport] = useState([]);

  const fetchReport = async()=>{

    const response =
    await axios.get(
      "http://localhost:3000/report"
    );

    setReport(response.data);
  };

  useEffect(()=>{
    fetchReport();
  },[]);

  return(
 <>
 <Navbar />


      <div className="p-5">

      <h1 className="text-3xl font-bold mb-5">
      Monthly Payroll Report
      </h1>

      <table className="w-full border">

      <thead>
      <tr>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Position</th>
        <th>Department</th>
        <th>Net Salary</th>
      </tr>
      </thead>

      <tbody>

      {report.map((item,index)=>(
        <tr key={index}>
          <td>{item.firstName}</td>
          <td>{item.lastName}</td>
          <td>{item.position}</td>
          <td>{item.departmentName}</td>
          <td>{item.netSalary}</td>
        </tr>
      ))}

      </tbody>

      </table>

      </div>
   </>
  );
}

export default Reports;