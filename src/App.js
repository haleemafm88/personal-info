import React from 'react';
import './App.css';

function App() {
  const name="Haleema f.m";
  const age="21";
  const isStudent=true;

  const headingColor="lightblue";

  const favoriteHobbies=["Reading","Hiking","Coding"];
  
  const hobbyListFor=[];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListFor.push(<li key={i}>{favoriteHobbies[i]}</li>);
}

const hobbyListMap = favoriteHobbies.map((hobby, index) => (
    <li key={index}>{hobby}</li>
  )); 

  function showEnthusiasm() {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";
    document.getElementById("mainHeading").style.backgroundColor = headingColor;
}
return (
    <div className="container mt-4">
      {/* Heading */}
      <h1 id="mainHeading" className="p-2 mb-4">My Personal Info</h1>

      {/* Bootstrap Card */}
      <div className="card mb-4" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">Personal Details</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies Lists */}
      <h3>Hobbies (for loop)</h3>
      <ul>{hobbyListFor}</ul>

      <h3>Hobbies (map)</h3>
      <ul>{hobbyListMap}</ul>

      {/* Button */}
      <button className="btn btn-primary mt-3" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      {/* Message */}
      <p id="message" className="mt-3">
        Click the button to see my enthusiasm!
      </p>
    </div>
  );
}

export default App;



