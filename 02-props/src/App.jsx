import React from 'react';
import Card from "./components/Card";// Import Card component

const App = () => {
  return (
    <div className="parent">
      <Card user="aman" age={18} />
       <Card user="saurabh" age={20} />
    </div>
  );
};

export default App;