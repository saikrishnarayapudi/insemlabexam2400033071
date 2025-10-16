import React, { useState } from "react";
import './App.css'; 

const employees = [
  { id: 1, name: "John", department: "HR", salary: 85000 },
  { id: 2, name: "Smith", department: "accounts", salary: 50000 },
  { id: 3, name: "alex", department: "teamlead", salary: 60000 },
  { id: 4, name: "charley", department: "projecthead", salary: 55000 },
  { id: 5, name: "bob", department: "team member", salary: 40000 },
  
];

const EmployeeTable = () => {
  const [sortedData, setSortedData] = useState(employees);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "ascending" });

  const handleSort = (columnName) => {
    let direction = "ascending";
    if (sortConfig.key === columnName && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key: columnName, direction });
    
    const sortedEmployees = [...sortedData].sort((a, b) => {
      if (a[columnName] < b[columnName]) {
        return direction === "ascending" ? -1 : 1;
      }
      if (a[columnName] > b[columnName]) {
        return direction === "ascending" ? 1 : -1;
      }
      return 0;
    });

    setSortedData(sortedEmployees);
  };


  const renderHeader = () => {
    const headers = ["name", "department", "salary"];
    return headers.map((header) => (
      <th key={header} onClick={() => handleSort(header)} style={{ cursor: 'pointer' }}>
        {header.charAt(0).toUpperCase() + header.slice(1)}
        {sortConfig.key === header ? (sortConfig.direction === "ascending" ? " 🔼" : " 🔽") : ""}
      </th>
    ));
  };

  const renderRows = () => {
    return sortedData.map((employee) => (
      <tr key={employee.id}>
        <td>{employee.name}</td>
        <td>{employee.department}</td>
        <td>{employee.salary}</td>
      </tr>
    ));
  };
  return (
    <div>
      <table className="employee-table">
        <thead>
          <tr>{renderHeader()}</tr>
        </thead>
        <tbody>{renderRows()}</tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
