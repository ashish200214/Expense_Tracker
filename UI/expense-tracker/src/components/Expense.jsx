import SideNavBar from "./SideNavBar";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Expense(){
    
}

// export default function Expense() {
//     const [listOfCategory, setListOfCategory] = useState([]);
//     const [expenseVisible, setExpenseVisible] = useState(false);
//     const [title, setTitle] = useState("");
//     const [amount, setAmount] = useState();
//     const [date, setDate] = useState("");
//     const [description, setDescription] = useState("");
//     const [categoryId, setCategoryId] = useState();
//     const [expenseObj, setExpenseObj] = useState({});

//     const onClickToCreateExpense = () => {
//         setExpenseVisible(!expenseVisible);
//     };

//     useEffect(() => {
//         async function getDataFromBackend() {
//             try {
//                 const response = await axios.get("http://localhost:8080/api/category/");
//                 setListOfCategory(response.data);

//                 if (response.data.length > 0) {
//                     setCategoryId(response.data[0].id);
//                 }

//                 console.log(response.data);
//             } catch (error) {
//                 console.log(error);
//             }
//         }

//         getDataFromBackend();
//     }, []);

//     return (
//         <>
//             <div className="container-fluid justify-content-center mt-2">
//                 <div className="container-fluid d-flex rounded-3 p-3 bg-info justify-content-center">
//                     <a className="btn btn-danger me-2" onClick={onClickToCreateExpense}>
//                         Create Expense
//                     </a>
//                     <a className="btn btn-danger">Get All Expense</a>
//                 </div>

//                 <div
//                     className={`input-group-lg mt-3 justify-content-center ${
//                         expenseVisible ? "d-flex" : "d-none"
//                     }`}
//                 >
//                     <input
//                         onChange={(e) => {
//                             if (e.target.value.trim() !== "") {
//                                 setTitle(e.target.value);
//                             }
//                         }}
//                         placeholder="Title"
//                         className="input-group-text me-4"
//                         type="text"
//                         id="title"
//                     />

//                     <input
//                         onChange={(e) => {
//                             if (e.target.value.trim() !== "") {
//                                 setDescription(e.target.value);
//                             }
//                         }}
//                         placeholder="Description"
//                         className="input-group-text me-4"
//                         type="text"
//                     />

//                     <input
//                         onChange={(e) => {
//                             if (e.target.value.trim() !== "") {
//                                 setAmount(parseInt(e.target.value));
//                             }
//                         }}
//                         placeholder="Amount"
//                         className="input-group-text me-4"
//                         type="text"
//                     />

//                     <select
//                         value={categoryId || ""}
//                         onChange={(e) => {
//                             setCategoryId(Number(e.target.value));
//                         }}
//                     >
//                         {listOfCategory.map((element) => {
//                             return (
//                                 <option key={element.id} value={element.id}>
//                                     {element.title}
//                                 </option>
//                             );
//                         })}
//                     </select>

//                     <input
//                         onChange={(e) => {
//                             if (e.target.value.trim() !== "") {
//                                 console.log(e.target.value);
//                                 setDate(e.target.value);
//                             }
//                         }}
//                         placeholder="Date"
//                         className="input-group-text me-4"
//                         type="date"
//                     />

//                     <input
//                         onClick={async () => {
//                             const newObj = {
//                                 title: title,
//                                 amount: amount,
//                                 description: description,
//                                 date: date,
//                                 categoryId: categoryId,
//                             };

//                             setExpenseObj((prev) => ({ ...newObj }));
//                             console.log(expenseObj);

//                             try {
//                                 const response = await axios.post(
//                                     "http://localhost:8080/api/expense/",
//                                     expenseObj
//                                 );
//                                 console.log("Data stored");
//                             } catch (error) {
//                                 console.log(error);
//                             }
//                         }}
//                         className="btn btn-danger ms-3"
//                         type="submit"
//                         value="Submit"
//                     />
//                 </div>
//             </div>
//         </>
//     );
// }