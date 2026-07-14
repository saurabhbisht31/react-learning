import React, { useState } from 'react';
import {X} from 'lucide-react';

const App = () => {
  const [first, setfirst] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copytask = [...task];
    copytask.push({
      title: first,
      details: details,
    });

    setTask(copytask);

    console.log(first, details);

    setfirst('');
    setDetails('');
  };
  const deletNote=(idx)=>{
const copyTask = [...task];
copyTask.splice(idx,1)
setTask(copyTask)


  }


  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-4 p-10 lg:w-1/2 items-start"
      >
        <h1 className="text-3xl text-blue-300 font-bold">
          Add Notes
        </h1>

        <input
          type="text"
          placeholder="Enter notes heading"
          className="w-full font-medium px-5 py-2 border-2 outline-none rounded"
          value={first}
          onChange={(e) => setfirst(e.target.value)}
        />

        <textarea
          placeholder="Write Details"
          className="w-full h-32 px-5 py-2 font-medium border-2 outline-none rounded"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button className="active:scale-95 bg-blue-100 w-full text-black px-5 py-2 rounded">
          Add Notes
        </button>
      </form>

      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold mb-5">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 mt-6 h-[90%] overflow-auto">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className=" relative flex justify-between flex-col items-start  h-52 w-40 rounded-xl px-4 bg-cover py-6  bg-[url('https://imgs.search.brave.com/vK1LL07CAx0Adj6xjuw4TwxCbiactFhjA-YOMvS01OY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY5NC9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw')] text-black p-4"
              >
              <div>
                <h3 className=" leading-tight font-bold text-xl">{elem.title}</h3>
                <p className="mt-2 leading-tight font-medium text-gray-700 ">{elem.details}</p>
</div>
<button  onClick={()=>{
  deletNote(idx)
}}className= ' text-xs  cursor-pointer active:scale-95 font-bold rounded py-1 w-full bg-red-500 text-white'>Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;