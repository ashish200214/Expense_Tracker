// import axios from "axios";
// import { useState } from "react";
// function Category() {
//   //arrow ffunction when userr click to create new Category
//   const clickedOnCategory = () => {
//     setVisible(!categoryVisible);
//   };

//   const onChangeOfTitleCategory = (e) => {
//     if (e.target.value.trim() != "") {
//       console.log(e.target.value);
//       setTitle(e.target.value);
//     }
//   };

//   const onChangeOfDescriptionCategory = (e) => {
//     if (e.target.value.trim() != "") {
//       console.log(description);
//       setDescription(e.target.value);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const categoryNew = {
//       title: title,
//       description: description,
//     };
//     setCategory((prev) => ({ ...prev, ...categoryNew }));
//     try {
//       const response = await axios.post(
//         "http://localhost:8080/api/category/",
//         category,
//       );
//       console.log(category);
//       console.log("Data stored");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState({ title: "", description: "" });

//   const [categoryVisible, setVisible] = useState(false);

//   const [expenseVisible, setExpenseVisible] = useState(false);
//   return (
//     <>
//       <div className="container-fluid justify-content-center mt-2">
//         <div className="container-fluid d-flex rounded-3 p-3 bg-info justify-content-center">
//           <a className="btn btn-danger me-2" onClick={clickedOnCategory}>
//             Create Category
//           </a>
//           <a className="btn btn-danger">Get All Category</a>
//         </div>
//         {/* Category Input Div */}
//         <div
//           className={`input-group-lg mt-3 justify-content-center ${categoryVisible ? "d-flex" : "d-none"}`}
//         >
//           <input
//             onChange={onChangeOfTitleCategory}
//             placeholder="Title"
//             className=" me-4 input-group-text"
//             type="text"
//             id="title"
//           />
//           <input
//             onChange={onChangeOfDescriptionCategory}
//             placeholder="Description"
//             className=" input-group-text"
//             type="text"
//           />
//           <input
//             onClick={handleSubmit}
//             className=" btn btn-danger ms-3"
//             type="submit"
//             value="Submit"
//           />
//         </div>
        
//       </div>
//     </>
//   );
// }
// export default Category;

import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "./SideNavBar";
import "./expense.css";
import AddCategory from "./AddCategory";
import Header from "./Header";

const API_URL = "http://localhost:8080/api";
export default function Category() {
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

  return (
    <div className="expense-layout">
      <SideNavBar />

      <main className="expense-main">
        <Header></Header>
        <section className="expense-content">
          <div className="expense-heading">
            <h1>Category</h1>
            <button
              className="primary-button"
              type="button"
              onClick={() => navigate("/category/add")}
            >
              <span>＋</span> Add Category
            </button>
          </div>

          <div className="expense-card">
            <div className="table-wrapper">
              <table className="expense-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    
                    <th className="actions-heading">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {category.map((category) => {
                    
                    return (
                    <tr key={category.id}>
                      <td>{category.title}</td>
                      <td>{category.description}</td>
                      <td>
                        <div className="row-actions">
                          <button type="button" aria-label={`Edit ${category.title}`}>✎</button>
                          <button
                            className="delete-action"
                            type="button"
                            aria-label={`Delete ${category.title}`}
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
