import { Component } from "react";

interface State {
  birth: string;
  title: string,
}

export default class Ex3 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      birth: "",
      title:"",
    };
  }

  handleChange = (event) => {
    this.setState({ birth: event.target.value });
  };
  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ title: this.state.birth });
  };

  render() {
    return (
      <div>
        <h2>Form color: {this.state.title}</h2>
        <label htmlFor="">color</label>
        <form onSubmit={this.handleSubmit}>
          <input
            type="date"
            value={this.state.birth}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
