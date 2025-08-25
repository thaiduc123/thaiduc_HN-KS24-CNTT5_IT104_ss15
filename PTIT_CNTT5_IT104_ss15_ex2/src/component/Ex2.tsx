import { Component } from "react";

interface State {
  color: string;
  title: string,
}

export default class Ex2 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      color: "",
      title:"",
    };
  }

  handleChange = (event) => {
    this.setState({ color: event.target.value });
  };
  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ title: this.state.color });
  };

  render() {
    return (
      <div>
        <h2>Form color: {this.state.title}</h2>
        <label htmlFor="">color</label>
        <form onSubmit={this.handleSubmit}>
          <input
            type="color"
            value={this.state.color}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
