import React, { useState } from 'react';

const App = () => {
  const [num, setNum] = useState([10,20,30]);

  const btnClicked = () => {
    const NewNum = [...num]
   NewNum.push(99);
   setNum(NewNum);


  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  );
};

export default App;