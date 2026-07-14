import React from 'react';

const Card = (props) => {
  return (
    <div className="card">
      <img
        src="https://images.unsplash.com/photo-1778483154373-6044a7867656?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8"
        alt=""
      />
      <h1>{props.user}, {props.age}</h1>
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      <button>View Profile</button>
    </div>
  );
};

export default Card;