import React from 'react';

const Success = ({ username, onLogout }) => {
  return (
    <div className="card p-4 shadow col-md-6 mx-auto">
      <h2 className="text-center text-success">Login Successful</h2>
      <p className="text-center">Welcome, <strong>{username}</strong>!</p>
      <div className="text-center">
        <button onClick={onLogout} className="btn btn-danger">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Success;
