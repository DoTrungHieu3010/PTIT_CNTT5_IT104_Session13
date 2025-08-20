import { Component } from "react";

interface Exercise02State {
  id: number;
  fullName: string;
  birthDate: string;
  address: string;
}

class Exercise02 extends Component<string, Exercise02State> {
  constructor(props: string) {
    super(props);
    this.state = {
      id: 1,
      fullName: "Nguyễn Văn Sơn",
      birthDate: "20/12/2023",
      address: "Thanh xuân Hà Nội",
    };
  }

  render() {
    return (
      <div>
        <h1>Thông tin cá nhân</h1>
        <p>Id: {this.state.id}</p>
        <p>Họ và tên: {this.state.fullName}</p>
        <p>Ngày sinh: {this.state.birthDate}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    );
  }
}

export default Exercise02;
