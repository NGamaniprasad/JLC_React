// import React, { Component } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import CourseList from "./CourseList";
// import "./App.css";
// import CookieConsent from "./CookieConsent";

// class App extends Component {
//   render() {
//     return (
//       <div className="d-flex flex-column min-vh-100">
//         <header>
//           <h2 className="text-center bg-danger text-white p-3 mb-0">
//             Courses at Gamani's Tech Zone
//           </h2>
//         </header>
//         <main className="flex-fill">
//           <CourseList />
//         </main>
//         <footer className="bg-dark text-white text-center py-3 mt-auto">
//           &copy; {new Date().getFullYear()} Gamani. All rights reserved.
//         </footer>
//         <CookieConsent />
//       </div>
//     );
//   }
// }

// export default App;
// Files are above project CookieConsent.js,CourseList.js will be commented.
// import React, { Component } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import JLCHeader from './JLCHeader';
// import JLCBody from './JLCBody';
// import { BrowserRouter } from 'react-router-dom';

// class App extends Component {
//   render() {
//     return (
//       <BrowserRouter>
//         <div className="card">
//           <JLCHeader />
//           <JLCBody />
//         </div>
//       </BrowserRouter>
//     );
//   }
// }

// export default App;

import React, { Component } from 'react'; 
import 'bootstrap/dist/css/bootstrap.min.css'; 
import LoginForm from './LoginForm'; 
 
class App extends Component { 
  
   render() { 
    return ( 
    <div className="card"> 
    <div className="card-header"> 
      <h2 className="text-center">Welcome to Java Learning Center</h2> 
    </div> 
   <div className="card-body"> 
       <LoginForm/> 
    </div> 
    </div> 
   ); 
  } 
} 
 
export default App;