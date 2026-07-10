import React from 'react'

const Heading = (prop) => {
  return (
    <div className="w-fit mx-auto ">
          <h2 className="md:text-5xl text-[2.5rem] font-bold text-zinc-800">
            <span className="text-green-500">{prop.highlight} </span>{prop.heading}
          </h2>
          <div className="w-35 h-1 bg-green-500 md:mt-6 ml-auto"></div>
        </div>
  )
}

export default Heading
