import "./App.css";
import React from "react";
import { Title, InputForm, Expense, Income } from "./components";

function App() {
  return (
    <div className="App">
      <Title />
      <InputForm />
      <h2>Transaction List:</h2>
      <div className="transaction-list">
        <Income />
        <Expense />
      </div>
    </div>
  );
}

export default App;
