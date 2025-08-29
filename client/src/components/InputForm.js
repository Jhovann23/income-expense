import axios from "axios";
import React, { useState } from "react";

const InputForm = () => {
  const [name, setName] = useState("");
  const [total, setTotal] = useState(0);
  const URL = "http://localhost:3000";

  const incomeHandler = (e) => {
    e.preventDefault()
    axios({
      method: "POST",
      url: `${URL}/incomes`,
      data: {
        name,
        total: +total,
      },
    })
      .then((result) => {
        console.log(result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const expenseHandler = (e) => {
    e.preventDefault()
    axios({
      method: "POST",
      url: `${URL}/expenses`,
      data: {
        name,
        total: +total,
      },
    })
      .then((result) => {
        console.log(result.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <div className="form-item">
        <p>Transaction Name:</p>
        <input
          type="text"
          onChange={(e) => {
            setName(e.target.value);
          }}
          required
        ></input>
      </div>
      <div className="form-item">
        <p>Total:</p>
        <input
          type="number"
          onChange={(e) => {
            setTotal(e.target.value);
          }}
          required
        ></input>
      </div>
      <div className="btn-submit">
        <button onClick={(e) => incomeHandler(e)}>Add Income</button>
        <button onClick={(e) => expenseHandler(e)}>Add Expense</button>
      </div>
    </div>
  );
};

export default InputForm;
