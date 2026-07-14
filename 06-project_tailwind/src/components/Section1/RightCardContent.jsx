import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h1 className="bg-white rounded-full h-9 w-9 text-xl font-semibold flex justify-center items-center">
        {props.id}
      </h1>

      <div>
        <p className="text-md leading-relaxed text-white mb-14">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto eos quis
          ducimus in modi voluptatibus.
        </p>

        <div className="flex justify-between">
          <button   style={{backgroundColor:props.color}}className="  text-white font-medium px-5 py-2 rounded-full">
            {props.tag}
          </button>

          <button className="text-white font-medium px-3 py-2 rounded-full">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;