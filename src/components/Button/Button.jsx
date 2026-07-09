import React from "react";

const Button = (props) => {
  return (
    <button className="cursor-pointer bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ease-in-out tracking-wide ">
      {props.content}
    </button>
  );
};

export default Button;