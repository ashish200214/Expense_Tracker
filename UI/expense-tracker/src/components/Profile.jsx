import axios from "axios";
import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "",
    mobileNo: "",
    email: "",
    profilePhoto: ""
  });

  const [image, setImage] = useState(null);
  const [edit, setEdit] = useState(false);
  const [photoUrl, setPhotoUrl] = useState(null);

  function getAuthConfig() {
    const token = localStorage.getItem("token");
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

  async function loadUser() {
    try {
      const response = await axios.get("/api/user/", getAuthConfig());
      setUser(response.data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  }

  async function loadProfilePhoto(filename) {
    if (!filename) {
      setPhotoUrl(null);
      return;
    }
    try {
      const response = await axios.get(
        `/api/user/profileImg/${encodeURIComponent(filename)}`,
        {
          ...getAuthConfig(),
          responseType: "blob",
        }
      );
      const blobUrl = URL.createObjectURL(response.data);
      setPhotoUrl(blobUrl);
    } catch (error) {
      console.log("Failed to load profile image", error);
      setPhotoUrl(null);
    }
  }

  useEffect(() => {
    async function init() {
      const userData = await loadUser();
      if (userData?.profilePhoto) {
        await loadProfilePhoto(userData.profilePhoto);
      }
    }
    init();
  }, []);

  const displayPhoto = photoUrl
    ? photoUrl
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "U")}&size=150`;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <img
                  src={displayPhoto}
                  alt="Profile"
                  className="rounded-circle shadow"
                  width={150}
                  height={150}
                  style={{ objectFit: "cover" }}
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
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={user.email || ""}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Mobile Number</label>
                <input
                  type="text"
                  className="form-control"
                  value={user.mobileNo || ""}
                  readOnly={!edit}
                  onChange={(e) => setUser({ ...user, mobileNo: e.target.value })}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Upload Profile Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={(e) => setImage(e.target.files[0])}
                />
                <button
                  onClick={async () => {
                    if (!image) return alert("Please select an image first");
                    const formData = new FormData();
                    formData.append("image", image);
                    try {
                      await axios.post("/api/user/uploadProfile/", formData, getAuthConfig());
                      alert("Profile Photo Uploaded Successfully");
                      const userData = await loadUser();
                      if (userData?.profilePhoto) {
                        await loadProfilePhoto(userData.profilePhoto);
                      }
                    } catch (error) {
                      console.log(error);
                      alert("Failed to upload image");
                    }
                  }}
                  className="btn btn-primary mt-2"
                >
                  Upload Image
                </button>
              </div>

              <div className="text-center mt-4">
                {!edit ? (
                  <button className="btn btn-primary" onClick={() => setEdit(true)}>
                    Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      className="btn btn-success me-2"
                      onClick={async () => {
                        try {
                          await axios.put("/api/user/", user, getAuthConfig());
                          setEdit(false);
                          alert("Profile Updated Successfully");
                        } catch (error) {
                          console.log(error);
                        }
                      }}
                    >
                      Save
                    </button>
                    <button className="btn btn-danger" onClick={() => setEdit(false)}>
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
