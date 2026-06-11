import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SideNavBar from "./SideNavBar";
import "./expense.css";
import axios from "axios";
import Header from "./Header";
export default function AddExpense() {
  const navigate = useNavigate();
  const [category, setCategory] = useState([])
  const [title,setTitle] = useState("")
  const [categoryId,setCategoryId] = useState()
  const [amount, setAmount] = useState()
  const [date,setDate] = useState()
  const [paymentType,setPaymentType] = useState("")
  const [description,setDescription] = useState("")
  useEffect(()=>{
    async function loadTheCategories(){
        const token = localStorage.getItem("token")
        try {
            const response = await axios.get("http://localhost:8080/api/category/",{
             headers: {
              Authorization: `Bearer ${token}`,
        },
        })
        setCategory(response.data)
        } catch (error) {
            console.log(error)   
        }

    }
    loadTheCategories()
  },[])
  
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
              <h1>Add Expense</h1>
              <p>Record a new transaction in your expense list.</p>
            </div>
          </div>

            <div className="form-section-heading">
              <h2>Expense Details</h2>
              <p>Enter the transaction information below.</p>
            </div>

            <div className="expense-form-grid">
              <div className="expense-form-field expense-form-field-wide">
                <label htmlFor="title">Expense title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={title}
                  onChange={(e)=>{
                    setTitle(e.target.value)
                  }}
                  placeholder="e.g. Team lunch"
                  
                />
               
              </div>

              <div className="expense-form-field">
                <label htmlFor="amount">Amount</label>
                <div className={`amount-input`}>
                  <span>₹</span>
                  <input
                    id="amount"
                    name="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    onChange={(e)=>{
                        if(e.target.value.trim()!=""){
                            setAmount(Number(e.target.value))
                        }
                    }}
                  />
                </div>
                
              </div>

              <div className="expense-form-field">
                <label htmlFor="categoryId">Category</label>
                <select
                  id="categoryId"
                  name="categoryId"
                  onChange={(e)=>{
                    if(e.target.value.trim()!=""){
                        setCategoryId(Number(e.target.value))
                    }
                  }}
                >
                  <option value="">Select category</option>
                  {category.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                
              </div>

              <div className="expense-form-field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  onChange={(e)=>{
                        if(e.target.value.trim()!=""){
                            setDate(e.target.value)
                        }
                  }}
                />
              </div>

              <div className="expense-form-field">
                <label htmlFor="paymentType">Payment Type</label>
                <select
                  id="paymentType"
                  name="paymentType"
                  onChange={(e)=>{
                    if(e.target.value.trim()!=""){
                        setPaymentType(e.target.value)
                    }
                  }}
                >
                  <option value="">Select payment method</option>
                  <option value="CASH">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="CARD">Card</option>
                  <option value="BANK_TRANSFER">Bank transfer</option>
                </select>
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="description">
                  Notes <span>(optional)</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Add any details about this expense"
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
                const expense= {
                    "title":title,
                    "description" : description,
                    "amount" : amount,
                    "categoryId" : categoryId,
                    "date" : date,
                    "paymentType" :paymentType
                }

                try {
                    const response=axios.post("http://localhost:8080/api/expense/",expense,{
                        headers: {
                        Authorization: `Bearer ${token}`
                    },
                    })
                    alert("Expense Saved")
                } catch (error) {
                    console.log(error)
                }

              }} className="primary-button save-expense-button" type="submit">
                <span aria-hidden="true">＋</span>
                Add Expense
              </button>
            </div>
        </section>
      </main>
    </div>
  );
}
