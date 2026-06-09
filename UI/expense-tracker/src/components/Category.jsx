import axios from "axios";
import { useState } from "react";
function Category() {
  //arrow ffunction when userr click to create new Category
  const clickedOnCategory = () => {
    setVisible(!categoryVisible);
  };

  const onChangeOfTitleCategory = (e) => {
    if (e.target.value.trim() != "") {
      console.log(e.target.value);
      setTitle(e.target.value);
    }
  };

  const onChangeOfDescriptionCategory = (e) => {
    if (e.target.value.trim() != "") {
      console.log(description);
      setDescription(e.target.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const categoryNew = {
      title: title,
      description: description,
    };
    setCategory((prev) => ({ ...prev, ...categoryNew }));
    try {
      const response = await axios.post(
        "http://localhost:8080/api/category/",
        category,
      );
      console.log(category);
      console.log("Data stored");
    } catch (error) {
      console.log(error);
    }
  };

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState({ title: "", description: "" });

  const [categoryVisible, setVisible] = useState(false);

  const [expenseVisible, setExpenseVisible] = useState(false);
  return (
    <>
      <div className="container-fluid justify-content-center mt-2">
        <div className="container-fluid d-flex rounded-3 p-3 bg-info justify-content-center">
          <a className="btn btn-danger me-2" onClick={clickedOnCategory}>
            Create Category
          </a>
          <a className="btn btn-danger">Get All Category</a>
        </div>
        {/* Category Input Div */}
        <div
          className={`input-group-lg mt-3 justify-content-center ${categoryVisible ? "d-flex" : "d-none"}`}
        >
          <input
            onChange={onChangeOfTitleCategory}
            placeholder="Title"
            className=" me-4 input-group-text"
            type="text"
            id="title"
          />
          <input
            onChange={onChangeOfDescriptionCategory}
            placeholder="Description"
            className=" input-group-text"
            type="text"
          />
          <input
            onClick={handleSubmit}
            className=" btn btn-danger ms-3"
            type="submit"
            value="Submit"
          />
        </div>
        
      </div>
    </>
  );
}
export default Category;
