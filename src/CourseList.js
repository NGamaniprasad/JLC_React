// import React, { Component } from "react";

// class CourseList extends Component {
//   state = {
//     mycourses: [],
//     newCourse: {
//       courseId: "",
//       courseName: "",
//       duration: "",
//       trainer: "",
//       enrollments: "",
//     },
//     isEditing: false,
//     editingIndex: null,
//   };

//   componentDidMount() {
//     const savedData = localStorage.getItem("courses");
//     if (savedData) {
//       this.setState({ mycourses: JSON.parse(savedData) });
//     } else {
//       const mockData = [
//         {
//           courseId: "JLC101",
//           courseName: "ReactJS",
//           duration: "4 Weeks",
//           trainer: "John",
//           enrollments: 150,
//         },
//         {
//           courseId: "JLC102",
//           courseName: "NodeJS",
//           duration: "5 Weeks",
//           trainer: "Sara",
//           enrollments: 95,
//         },
//       ];
//       this.setState({ mycourses: mockData });
//       localStorage.setItem("courses", JSON.stringify(mockData));
//     }
//   }

//   handleInputChange = (e) => {
//     const { name, value } = e.target;
//     this.setState({
//       newCourse: { ...this.state.newCourse, [name]: value },
//     });
//   };

//   handleAddCourse = () => {
//     const { courseId, courseName, duration, trainer, enrollments } =
//       this.state.newCourse;

//     if (!courseId || !courseName || !duration || !trainer || !enrollments) {
//       alert("Please fill all fields.");
//       return;
//     }

//     const newCourse = {
//       courseId,
//       courseName,
//       duration,
//       trainer,
//       enrollments: parseInt(enrollments),
//     };

//     this.setState(
//       (prevState) => ({
//         mycourses: [...prevState.mycourses, newCourse],
//         newCourse: {
//           courseId: "",
//           courseName: "",
//           duration: "",
//           trainer: "",
//           enrollments: "",
//         },
//       }),
//       () => {
//         localStorage.setItem("courses", JSON.stringify(this.state.mycourses));
//       }
//     );
//   };

//   handleEdit = (course, index) => {
//     this.setState({
//       newCourse: { ...course, enrollments: course.enrollments.toString() },
//       isEditing: true,
//       editingIndex: index,
//     });
//   };

//   handleUpdateCourse = () => {
//     const { newCourse, editingIndex, mycourses } = this.state;
//     if (
//       !newCourse.courseId ||
//       !newCourse.courseName ||
//       !newCourse.duration ||
//       !newCourse.trainer ||
//       !newCourse.enrollments
//     ) {
//       alert("Please fill all fields.");
//       return;
//     }

//     const updatedCourses = [...mycourses];
//     updatedCourses[editingIndex] = {
//       ...newCourse,
//       enrollments: parseInt(newCourse.enrollments),
//     };

//     this.setState(
//       {
//         mycourses: updatedCourses,
//         newCourse: {
//           courseId: "",
//           courseName: "",
//           duration: "",
//           trainer: "",
//           enrollments: "",
//         },
//         isEditing: false,
//         editingIndex: null,
//       },
//       () => {
//         localStorage.setItem("courses", JSON.stringify(this.state.mycourses));
//       }
//     );
//   };

//   handleDelete = (courseId) => {
//     const updatedCourses = this.state.mycourses.filter(
//       (course) => course.courseId !== courseId
//     );
//     this.setState({ mycourses: updatedCourses }, () => {
//       localStorage.setItem("courses", JSON.stringify(this.state.mycourses));
//     });
//   };

//   render() {
//     const { courseId, courseName, duration, trainer, enrollments } =
//       this.state.newCourse;

//     const mycourseList = this.state.mycourses.map((mycourse, index) => (
//       <tr key={mycourse.courseId}>
//         <td>{mycourse.courseId}</td>
//         <td>{mycourse.courseName}</td>
//         <td>{mycourse.duration}</td>
//         <td>{mycourse.trainer}</td>
//         <td>{mycourse.enrollments}</td>
//         <td>
//           <button
//             className="btn btn-primary btn-sm me-2"
//             onClick={() => this.handleEdit(mycourse, index)}
//           >
//             Edit
//           </button>
//           <button
//             className="btn btn-danger btn-sm"
//             onClick={() => this.handleDelete(mycourse.courseId)}
//           >
//             Delete
//           </button>
//         </td>
//       </tr>
//     ));

//     return (
//       <div className="container">
//         <br />
//         <h4>{this.state.isEditing ? "Edit Course" : "Add New Course"}</h4>
//         <div className="row g-2 mb-3">
//           <div className="col">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Course ID"
//               name="courseId"
//               value={courseId}
//               onChange={this.handleInputChange}
//               disabled={this.state.isEditing} // prevent ID change during edit
//             />
//           </div>
//           <div className="col">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Course Name"
//               name="courseName"
//               value={courseName}
//               onChange={this.handleInputChange}
//             />
//           </div>
//           <div className="col">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Duration"
//               name="duration"
//               value={duration}
//               onChange={this.handleInputChange}
//             />
//           </div>
//           <div className="col">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Trainer"
//               name="trainer"
//               value={trainer}
//               onChange={this.handleInputChange}
//             />
//           </div>
//           <div className="col">
//             <input
//               type="number"
//               className="form-control"
//               placeholder="Enrollments"
//               name="enrollments"
//               value={enrollments}
//               onChange={this.handleInputChange}
//             />
//           </div>
//           <div className="col">
//             {this.state.isEditing ? (
//               <button className="btn btn-warning w-100" onClick={this.handleUpdateCourse}>
//                 Update Course
//               </button>
//             ) : (
//               <button className="btn btn-success w-100" onClick={this.handleAddCourse}>
//                 Add Course
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="table table-bordered table-hover">
//           <thead className="table-dark">
//             <tr>
//               <th>Course ID</th>
//               <th>Course Name</th>
//               <th>Duration</th>
//               <th>Trainer</th>
//               <th>Enrollments</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>{mycourseList}</tbody>
//         </table>
//       </div>
//     );
//   }
// }

// export default CourseList;
