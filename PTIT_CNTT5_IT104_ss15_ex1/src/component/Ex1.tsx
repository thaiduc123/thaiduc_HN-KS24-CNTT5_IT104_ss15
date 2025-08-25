import { Component } from "react";

interface State {
  email: string;
}

export default class Ex7 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
    };
  }

  handleChange = (event) => {
    this.setState({ email: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    console.log(this.state.email);
  };

  render() {
    return (
      <div>
        <h2>Form</h2>
        <label htmlFor="">Email</label>
        <form onSubmit={this.handleSubmit}>
          <input
            type="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
