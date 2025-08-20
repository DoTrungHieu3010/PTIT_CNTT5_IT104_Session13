import { Component } from "react";
import Children_Comp from "./Children_Comp";

interface ParentState {
  fullName: string;
}

class Parent_Comp extends Component<string, ParentState> {
  constructor(props: string) {
    super(props);
    this.state = {
      fullName: "Nguyễn Văn Nam",
    };
  }

  render() {
    return (
      <div>
        <Children_Comp fullName={this.state.fullName} />
      </div>
    );
  }
}

export default Parent_Comp;
