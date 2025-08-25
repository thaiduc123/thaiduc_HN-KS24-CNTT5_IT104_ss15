import { Component } from "react";

interface State {
  range: number;
  title: number,
}

export default class Ex4 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      range: 0,
      title: 0,
    };
  }

  handleChange = (event) => {
    this.setState({ range: event.target.value });
  };
  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ title: this.state.range });
  };

  render() {
    return (
      <div>
        <h2>Tien do hoan thanh: {this.state.title}%</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="range"
            min={0}
            max={100}
            value={this.state.range}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
