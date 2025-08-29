import React, { useState, useEffect } from "react";
import axios from "axios";

const Income = () => {
  const [Incomes, setIncomes] = useState([]);
  const URL = "http://localhost:3000";

  const getIncomes = () => axios({
    method: "GET",
    url: "http://localhost:3000/incomes"
  }).then((income) => {
    setIncomes(income.data)
  }).catch((err) => {
    console.log(err)
  } )

  useEffect(() => {
    getIncomes()
  }, [])


  const deleteHandler = (e, id) => {
    e.preventDefault()
    axios({
      url: `${URL}/incomes/${id}`,
      method: "DELETE",
    })
      .then((result) => {
        console.log(`Berhasil Delete ${result}`);
        getIncomes();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="income">
      <h2>Income List</h2>
      {Incomes.length !== 0 ? (
        Incomes.map((income) => {
          return (
            <div className="content">
              <div>
                <div className="title-income">{income.name}</div>
                <div>Rp. {income.total}</div>
              </div>

              <div className="btn-delete">
                <button
                  onClick={(e) => {
                    deleteHandler(e, income.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <p>There Is No Income</p>
      )}
    </div>
  );
};

export default Income;
