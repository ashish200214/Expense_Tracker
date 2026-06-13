import axios from "axios";
import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "",
    mobileNo: ""
  });

  const [image,setImage] = useState(null)

  const [edit, setEdit] = useState(false);

  function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/user/",
          getAuthConfig()
        );

        setUser(response.data);
      } catch (error) {
        console.log(error);
      }
    }

    loadUser();
  }, []);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <img
                  src={`https://ui-avatars.com/api/?name=${user.name}&size=150`}
                  alt="Profile"
                  className="rounded-circle shadow"
                />

                <h3 className="mt-3">Profile</h3>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>

                <input
                  type="text"
                  className="form-control"
                  value={user.name}
                  readOnly={!edit}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>

                <input
                  type="email"
                  className="form-control"
                  value={user.email}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Mobile Number</label>

                <input
                  type="text"
                  className="form-control"
                  value={user.mobileNo}
                  readOnly={!edit}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      mobileNo: e.target.value,
                    })
                  }
                  
                />
                <label className="form-label fw-bold">Upload Profile Photo</label>
                <input type="file" name="" onChange={(e)=>{
                  setImage(e.target.files[0])
                }}/>
                <button onClick={async ()=>{
                  const formData = new FormData();
                  formData.append("image",image);
                  try {
                    await axios.post("http://localhost:8080/api/user/uploadProfile/",formData,getAuthConfig())
                    alert("Profile Photo Uploaded Successfully");
                  } catch (error) {
                    console.log(error)
                  }
                }} className="btn btn-primary text-center mt-4">Upload Image</button>
              </div>

              <div className="text-center mt-4">
                {!edit ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => setEdit(true)}
                  >
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      className="btn btn-success me-2"
                      onClick={async () => {
                        try {
                          await axios.put(
                            "http://localhost:8080/api/user/",
                            user,
                            getAuthConfig()
                          );

                          setEdit(false);
                          alert("Profile Updated Successfully");
                        } catch (error) {
                          console.log(error);
                        }
                      }}
                    >
                      Save
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        setEdit(false);
                      }}
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}