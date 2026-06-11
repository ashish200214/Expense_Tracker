import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "./SideNavBar";
import "./expense.css";
import Header from "./Header";
const API_URL = "http://localhost:8080/api";

export default function Expense() {
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);
  const [expenses, setExpenses] = useState([]);

  function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

  const handleRequestError = useCallback((error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      navigate("/login", { replace: true });
      return;
    }

    console.error("Unable to load expenses", error);
  }, [navigate]);

  async function loadAllExpenses() {
    try {
      const response = await axios.get(
        `${API_URL}/expense/all/`,
        getAuthConfig(),
      );
      setExpenses(response.data);
    } catch (error) {
      handleRequestError(error);
    }
  }

  async function handleCategoryChange(event) {
    const categoryId = event.target.value;

    if (categoryId === "all") {
      await loadAllExpenses();
      return;   
    }

    try {
      const response = await axios.get(
        `${API_URL}/category/specific/${categoryId}`,
        getAuthConfig(),
      );
      setExpenses(response.data);
    } catch (error) {
      handleRequestError(error);
    }
  }

  useEffect(() => {
    async function loadInitialData() {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const [categoryResponse, expenseResponse] = await Promise.all([
          axios.get(`${API_URL}/category/`, getAuthConfig()),
          axios.get(`${API_URL}/expense/all/`, getAuthConfig()),
        ]);

        setCategory(categoryResponse.data);
        setExpenses(expenseResponse.data);
      } catch (error) {
        handleRequestError(error);
      }
    }

    loadInitialData();
  }, [handleRequestError, navigate]);

  function getCategoryTitle(categoryId) {
    return (
      category.find((element) => element.id === categoryId)?.title ??
      "Unknown"
    );
  }
  return (
    <div className="expense-layout">
      <SideNavBar />

      <main className="expense-main">
        <Header></Header>

        <section className="expense-content">
          <div className="expense-heading">
            <h1>Expenses</h1>
            <button
              className="primary-button"
              type="button"
              onClick={() => navigate("/expense/add")}
            >
              <span>＋</span> Add Expense
            </button>
          </div>

          <div className="expense-card">
            <div className="expense-filters">
              <label className="search-box">
                <span>⌕</span>
                <input type="search" placeholder="Search by title..." />
              </label>

              <select
                onChange={handleCategoryChange}
                defaultValue="all"
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>
                {category.map((element) => (
                  <option key={element.id} value={element.id}>
                    {element.title}
                  </option>
                ))}
              </select>

              <div className="date-range">
                <input type="date" aria-label="Start date" />
                <span>–</span>
                <input type="date" aria-label="End date" />
              </div>

              <button className="filter-button" type="button">Filter</button>
            </div>

            <div className="table-wrapper">
              <table className="expense-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th className="actions-heading">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense) => {
                    const categoryTitle = getCategoryTitle(expense.categoryId);

                    return (
                    <tr key={expense.id}>
                      <td>{expense.title}</td>
                      <td>
                        <span className={`category-badge badge-${categoryTitle.toLowerCase()}`}>
                          {categoryTitle}
                        </span>
                      </td>
                      <td>₹ {expense.amount}</td>
                      <td>{expense.date}</td>
                      <td>
                        <div className="row-actions">
                          <button type="button" aria-label={`Edit ${expense.title}`}>✎</button>
                          <button
                            className="delete-action"
                            type="button"
                            aria-label={`Delete ${expense.title}`}
                          >
                            ♲
                          </button>
                        </div>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* <div className="pagination" aria-label="Expense pages">
              <button type="button" aria-label="Previous page">‹</button>
              <button className="page-active" type="button">1</button>
              <button type="button">2</button>
              <button type="button">3</button>
              <span>...</span>
              <button type="button">10</button>
              <button type="button" aria-label="Next page">›</button>
            </div> */}
          </div>
        </section>
      </main>
    </div>
  );
}
