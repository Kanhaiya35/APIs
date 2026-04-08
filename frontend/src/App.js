import React, { useState } from "react";
import axios from "axios";

function App() {

  const [token, setToken] = useState("");
  const [name, setName] = useState("");
  const [result, setResult] = useState([]);

  // 🔐 Login
  const login = async () => {
    const res = await axios.post("http://localhost:5000/auth/login", {
      username: "kanhaiya"
    });
    setToken(res.data.token);
    alert("Logged in!");
  };

  // 🔍 Search
  const search = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/birthdate?name=${name}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setResult(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎯 Birth Records App</h1>

      <button onClick={login}>Login</button>

      <br /><br />

      <input
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={search}>Search</button>

      <div>
        {result.map((p, i) => (
          <div key={i}>
            <h3>{p.name}</h3>
            <p>{new Date(p.birthDate).toDateString()}</p>
            <p>{p.birthPlace}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;