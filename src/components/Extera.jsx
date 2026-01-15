import axios, { Axios } from "axios";
import React, { useEffect, useState } from "react";

function Extera() {
  const [data, setData] = useState([]);
  const url = "http://localhost:3000/products";
  useEffect(() => {
    axios.get(url).then((rse) => setData(rse.data));
  }, [data]);

  return (
    <div>
      {data.map((value, index) => {
        return (
          <div key={index}>
            <h1>tittle {value.title}</h1>
            <h1>Description {value.description}</h1>
            <h1>Price {value.price}</h1>
            <h1>Categery {value.category}</h1>
            <h1>Rating {value.rating}</h1>
          </div>
        );
      })}
      <h1 className="text-6xl text-red-500 font-bold">Hello React</h1>
    </div>
  );
}

export default Extera;
