import { Component } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface state {
  product: Product;
}

class Children2_Comp extends Component<state> {
  render() {
    const { product } = this.props;

    return (
      <div>
        <p>ID: {product.id}</p>
        <p>Name: {product.name}</p>
        <p>Price: ${product.price}</p>
        <p>Quantity: {product.quantity}</p>
      </div>
    );
  }
}

export default Children2_Comp;
