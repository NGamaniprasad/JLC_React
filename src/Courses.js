import React, { Component } from 'react';

class Courses extends Component {
  componentDidMount() {
    console.log("Courses - ", this.props);
  }
  render() {
    return (
      <div>
        
        <h2> This is Courses page </h2>
      </div>
    );
  }
}

export default Courses;