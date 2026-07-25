import React, { Component } from 'react';

class Home extends Component {
  componentDidMount() {
    console.log("Home - ", this.props);
  }
  render() {
    return (
      <div>
        <h2> This is Home page </h2>
       
      </div>
    );
  }
}

export default Home;