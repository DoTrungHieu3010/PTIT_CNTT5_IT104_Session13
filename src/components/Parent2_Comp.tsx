import { Component } from "react";
import Children2_Comp from "../components/Children2_Comp";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface state {
  product: Product;
}

class Parent2_Comp extends Component<string, state> {
  constructor(props: string) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Bưởi ba roi",
        price: 12000,
        quantity: 6,
      },
    };
  }

  render() {
    return (
      <div>
        <h2>Parent2 Component</h2>
        <Children2_Comp product={this.state.product} />
      </div>
    );
  }
}

export default Parent2_Comp;

