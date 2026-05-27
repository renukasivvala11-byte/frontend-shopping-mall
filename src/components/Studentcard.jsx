import React from 'react'

function Studentcard(props) {
  return (
    <div style={{border:"2px solid black",padding:"10px",width:"250px"}}>
        <h2>Name:{props.name}</h2>
        <h3>marks:{props.marks}</h3>
        <h4>Course:{props.course}</h4>
      
    </div>
  );
}

export default Studentcard;
