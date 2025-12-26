import React, { useState } from "react";

function FunctionalForm() {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Username:", formData.username);
    console.log("Password:", formData.password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2>Login Form Using Functional Component</h2>
        <label>Username:</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Password:  </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>
      <br />
      <br />
      <button type="submit">Submit</button>
      
    </form>
  );
}

export default FunctionalForm;
