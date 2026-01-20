import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "../Components/Card";

const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="center-text">Loading...</h2>;
  if (error) return <h2 className="center-text">{error}</h2>;

  return (
    <div className="app-container">
      <h1 className="title">Users List</h1>

      <div className="users-grid">
        {users.map((user) => (
          <Card key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default User;




