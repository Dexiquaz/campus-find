import React, { Component } from "react";

class LostItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      item: "Wallet",
      location: "Library",
      date: "10 March 2026"
    };
  }

  render() {
    return (
      <div>
        <h2>Lost Item Details</h2>
        <p>Item: {this.state.item}</p>
        <p>Location: {this.state.location}</p>
        <p>Date: {this.state.date}</p>
      </div>
    );
  }
}

export default LostItem;