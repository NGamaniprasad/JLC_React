// import React, { useEffect, useState } from "react";

// const CookieConsent = () => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const consent = localStorage.getItem("cookieConsent");
//     if (!consent) {
//       setVisible(true);
//     }
//   }, []);

//   const handleConsent = (type) => {
//     localStorage.setItem("cookieConsent", type);
//     setVisible(false);
//   };

//   if (!visible) return null;

//   return (
//     <div className="bg-light border-top shadow p-3 position-fixed bottom-0 w-100" style={{ zIndex: 9999 }}>
//       <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
//         <div className="mb-2 mb-md-0 text-center text-md-start">
//           🍪 We use cookies to enhance your experience. You can manage your preferences below.
//         </div>
//         <div className="d-flex gap-2 justify-content-center">
//           <button className="btn btn-success btn-sm" onClick={() => handleConsent("accepted_all")}>
//             Accept All
//           </button>
//           <button className="btn btn-success btn-sm" onClick={() => handleConsent("partial")}>
//             Partially Accept
//           </button>
//           <button className="btn btn-success btn-sm" onClick={() => handleConsent("rejected_all")}>
//             Reject All
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CookieConsent;
