import React, { useState, useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  const increase = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  const increase2 = () => {
    setCount2((prev) => {
      return prev + 1;
    });
  };

  useEffect(() => {
    console.log(" I love bangladesh");
  }, [count]);

  useEffect(() => {
    console.log(" this is the second useEffect");
  }, [count2]);

  return (
    <div className="w-1/2 mx-auto mt-50">
      <div>{count}</div>
      <div>
        <button onClick={increase}>Increase</button>
      </div>
      <div>{count2}</div>
      <div>
        <button onClick={increase2}>Increase</button>
      </div>
    </div>
  );
};

export default Counter;
