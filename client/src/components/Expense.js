import React, { useState, useEffect } from "react";
import axios from "axios";

const Expense = () => {
  const [Expense, setExpense] = useState([]);
  const URL = "http://localhost:3000";

  const getExpense = () => axios({
    method: "GET",
    url: "http://localhost:3000/expenses"
  }).then((expense) => {
    setExpense(expense.data)
  }).catch((err) => {
    console.log(err)
  } )

  useEffect(() => {
    getExpense()
  }, [])

  const deleteHandler = (id) => {
    axios({
      url: `${URL}/expenses/${id}`,
      method: "DELETE",
    })
      .then((result) => {
        console.log(`Berhasil Delete ${result}`);
        getExpense();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="expense">
      <h2>Expense List</h2>
      {Expense.length !== 0 ? (
        Expense.map((expense) => {
          return (
            <div className="content">
              <div>
                <div className="title-income">{expense.name}</div>
                <div>Rp. {expense.total}</div>
              </div>

              <div className="btn-delete">
                <button
                  onClick={() => {
                    deleteHandler(expense.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <p>There Is No Expense</p>
      )}
    </div>
  );
};

export default Expense;
