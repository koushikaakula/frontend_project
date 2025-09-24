import { Link } from "react-router-dom";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="header">
        <h1 className="text-2xl font-bold">Loan Issuance Management System</h1>
        <p className="sub-text">
          Track payments, calculate interest, and manage loans easily
        </p>
      </header>

      {/* Role Buttons */}
      <nav className="navbar">
        <Link to="/admin" className="btn">Admin</Link>
        <Link to="/lender" className="btn">Lender</Link>
        <Link to="/borrower" className="btn">Borrower</Link>
        <Link to="/analyst" className="btn">Financial Analyst</Link>
      </nav>

      {/* Dashboard */}
      <main className="flex-1 flex flex-col items-start px-12 py-8">
        <h2 className="dashboard-title">
          Dashboard <span className="text-gray-500">⚙️</span>
        </h2>
        <ul className="dashboard-list">
          <li>Manage user accounts</li>
          <li>Oversee platform operations</li>
          <li>Ensure data security</li>
        </ul>
      </main>
    </div>
  );
}
