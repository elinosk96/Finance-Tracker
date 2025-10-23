import React, { useState, useEffect } from 'react';
import { getReceipts } from '../firebase-config'; // Assuming you have a method to get all receipts
import { Bar } from 'react-chartjs-2'; // For the bar chart
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

// Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [totalReceipts, setTotalReceipts] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);

  function formattedDate(dateString) {
    const [day, month, year] = dateString.split('/');
    return new Date(`${year}-${month}-${day}`);
  }

  useEffect(() => {
    const fetchData = async () => {
      const receipts = await getReceipts();
      
      // Set total receipts and amount
      setTotalReceipts(receipts.length);
      setTotalAmount(receipts.reduce((acc, receipt) => acc + parseFloat(receipt.total), 0));
      setRecentTransactions(receipts.slice(0, 5)); // Last 5 receipts

      // Extract years from the receipts' date
      const receiptYears = [...new Set(receipts.map(receipt => formattedDate(receipt.date).getFullYear()).sort((a, b) => b - a))];
      setYears(receiptYears);
      
      if (receiptYears.length > 0) {
        setSelectedYear(receiptYears[0]); // Set default year to the first one
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const generateMonthlyData = () => {
      if (!selectedYear) return;

      const monthlyTotals = Array(12).fill(0); // 12 months in a year

      // Loop through receipts and calculate monthly totals
      recentTransactions.forEach(receipt => {
        const receiptDate = formattedDate(receipt.date);
        if (receiptDate.getFullYear() === selectedYear) {
          const month = receiptDate.getMonth(); // 0-11
          monthlyTotals[month] += parseFloat(receipt.total);
        }
      });

      setMonthlyData(monthlyTotals);
    };

    generateMonthlyData();
  }, [selectedYear, recentTransactions]);

  // Chart.js data for the bar chart
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Total Amount (ISK)',
        data: monthlyData,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <section id="dashboard">
      <h2>Dashboard</h2>
      <div className="dashboard-metrics">
        <div className="metric">
          <h3>Total Receipts</h3>
          <p>{totalReceipts}</p>
        </div>
        <div className="metric">
          <h3>Total Amount</h3>
          <p>{totalAmount} ISK</p>
        </div>
        <div className="metric">
          <h3>Recent Transactions</h3>
          <ul>
            {recentTransactions.map((receipt, index) => (
              <li key={index}>{receipt.storeName} - {receipt.date} - {receipt.total} ISK</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Year Dropdown */}
      <div>
        <label htmlFor="yearSelect">Select Year: </label>
        <select
          id="yearSelect"
          defaultValue={selectedYear}
          onChange={(e) => setSelectedYear(parseInt(e.target.value))}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Bar Chart for Monthly Totals */}
      {selectedYear && (
        <div>
          <h3>Monthly Totals for {selectedYear}</h3>
          <Bar data={chartData} options={{ responsive: true }} />
        </div>
      )}
    </section>
  );
};

export default Dashboard;
