import { useState } from "react";
import { financeData } from "./data/financeData";
import { buildTransactionsCsv, downloadFile } from "./utils/exportUtils";

import OverviewPanel from "./ui/OverviewPanel";
import TransactionList from "./ui/TransactionList";
import RoleToggle from "./ui/RoleToggle";
import SpendingInsights from "./ui/SpendingInsights";
import MonthlySummary from "./ui/MonthlySummary";
import ExpenseBarChart from "./ui/ExpenseBarChart";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [records, setRecords] = useState(financeData);
  const [role, setRole] = useState("viewer");

  function addTransaction(newItem) {
    setRecords((currentRecords) => [...currentRecords, newItem]);
  }

  function deleteTransaction(id) {
    setRecords((currentRecords) =>
      currentRecords.filter((item) => item.id !== id)
    );
  }

  function handleExport() {
    const dataString = JSON.stringify(records, null, 2);
    downloadFile(dataString, "moneymap-data.json", "application/json");
  }

  function handleCSVExport() {
    const csvContent = buildTransactionsCsv(records);
    downloadFile(csvContent, "moneymap-records.csv", "text/csv;charset=utf-8;");
  }

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#000000" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1 style={{ color: darkMode ? "white" : "black" }}>Money Map 💸</h1>

      <button onClick={() => setDarkMode((currentMode) => !currentMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <button
        onClick={handleExport}
        style={{ margin: "10px", padding: "8px", borderRadius: "6px" }}
      >
        📥 Download My Records
      </button>

      <button
        onClick={handleCSVExport}
        style={{ margin: "10px", padding: "8px", borderRadius: "6px" }}
      >
        📊 Export CSV
      </button>

      <RoleToggle currentRole={role} setRole={setRole} />

      <p>
        Current Mode:{" "}
        {role === "admin" ? "Full Control 🔓" : "View Only 👁️"}
      </p>

      <OverviewPanel records={records} />

      <TransactionList
        records={records}
        role={role}
        addTransaction={addTransaction}
        deleteTransaction={deleteTransaction}
      />

      <SpendingInsights records={records} />
      <MonthlySummary records={records} />
      <ExpenseBarChart records={records} />

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Created by Tanisha Jha
        <br />
        Developed as a Frontend + Data Analytics Project
      </p>
    </div>
  );
}

export default App;
