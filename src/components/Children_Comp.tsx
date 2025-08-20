import { Component } from "react";

interface state {
  fullName: string;
}

class Children_Comp extends Component<state> {
  render() {
    return (
      <div>
        <p>Họ và tên: {this.props.fullName}</p>
      </div>
    );
  }
}

export default Children_Comp;
