import React, { Component } from "react";

class ClassForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: ""
    };
  }

  eventHandler = (e) => {
    const { name, value } = e.target;

    this.setState({
      [name]: value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    console.log("Username:", this.state.username);
    console.log("Password:", this.state.password);
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <div>
          <h2>Login Form Using Class Component</h2>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={this.state.username}
            onChange={this.eventHandler}
          />
        </div>

        <div>
          <label>Password:  </label>
          <input
            type="password"
            name="password"
            value={this.state.password}
            onChange={this.eventHandler}
          />
        </div>
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default ClassForm;
