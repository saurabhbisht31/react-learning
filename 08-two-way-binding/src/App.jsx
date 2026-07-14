import React, { useState } from 'react';

const App = () => {
  const [title, setTitle] = useState('');

  const submithandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted by" ,title);
    console.log(title);

    // Clear the input after submitting
    setTitle('');
  };

  return (
    <div>
      <form onSubmit={submithandler}>
        <input
          type="text"
          placeholder="Enter your name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;