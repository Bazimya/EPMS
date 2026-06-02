import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const login = async()=>{

    const response =
    await axios.post(
      "http://localhost:3000/login",
      {username,password}
    );

    if(response.data === "success"){
      navigate("/employee");
    }else{
      alert("Invalid Credentials");
    }

  };

  return(
    <div className="p-10">

      <h1 className="text-3xl mb-5">
      Login
      </h1>

      <input
      type="text"
      placeholder="Username"
      value={username}
      onChange={(e)=>setUsername(e.target.value)}
      className="border p-2 block mb-3"
      />

      <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      className="border p-2 block mb-3"
      />

      <button
      onClick={login}
      className="bg-blue-600 text-white px-4 py-2"
      >
      Login
      </button>

    </div>
  );
}

export default Login;