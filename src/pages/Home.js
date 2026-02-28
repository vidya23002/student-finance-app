import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Student Finance Management System</h1>
      <p>Manage your income and expenses easily.</p>

      <Link to="/dashboard">
        <button style={{ padding: "10px 20px", fontSize: "16px" }}>
          Go to Dashboard
        </button>
      </Link>
    </div>
  );
}

export default Home;