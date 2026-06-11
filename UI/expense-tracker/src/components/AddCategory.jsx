import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "./SideNavBar";
import "./expense.css";
import axios from "axios";
import Header from "./Header";
export default function AddCategory() {
  const navigate = useNavigate();
  const [category, setCategory] = useState([])
  const [title,setTitle] = useState("")
  const [description,setDescription] = useState("")
  return (
    <div className="expense-layout">
      <SideNavBar />
      <main className="expense-main">
        <Header />
        <section className="expense-content add-expense-content">
          <div className="add-expense-heading">
            <button
              className="back-button"
              type="button"
              onClick={() => navigate("/expense")}
              aria-label="Back to expenses"
              title="Back to expenses"
            >
              ←
            </button>
            <div>
              <h1>Add Category</h1>
              <p>Record a new transaction in your expense list.</p>
            </div>
          </div>

            <div className="form-section-heading">
              <h2>Category Details</h2>
              <p>Enter the Category information below.</p>
            </div>

            <div className="expense-form-grid">
              <div className="expense-form-field expense-form-field-wide">
                <label htmlFor="title">Category title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={title}
                  onChange={(e)=>{
                    setTitle(e.target.value)
                  }}
                  placeholder="e.g. Food"
                  
                />
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="description">
                  Notes <span>(optional)</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Add any details about this Category"
                  onChange={(e)=>{
                    if(e.target.value.trim()!=""){
                        setDescription(e.target.value)
                    }
                  }}
                />
              </div>
            </div>

            <div className="expense-form-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => navigate("/expense")}
              >
                Cancel
              </button>
              <button onClick={async ()=>{
                const token = localStorage.getItem("token")
                const category= {
                    "title":title,
                    "description" : description
                }

                try {
                    const response=axios.post("http://localhost:8080/api/category/",category,{
                        headers: {
                        Authorization: `Bearer ${token}`
                    },
                    })
                    alert("Category Saved")
                } catch (error) {
                    console.log(error)
                }

              }} className="primary-button save-expense-button" type="submit">
                <span aria-hidden="true">＋</span>
                Add Category
              </button>
            </div>
        </section>
      </main>
    </div>
  );
}
