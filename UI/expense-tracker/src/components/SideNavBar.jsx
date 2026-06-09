import { useNavigate } from "react-router-dom";

export default function SideNavBar(){
const navigate = useNavigate();
    function logout(){
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login")
    }
    return(
        <>
        <div class="row min-vh-100">
            <nav class="col-md-3 col-lg-2 d-md-block bg-dark text-white sidebar p-3">
                <h4 class="text-center py-2">My App</h4>
                
                <ul class="nav flex-column no-playlists">
                    <li class="nav-item mb-2">
                        <a href="#" class="nav-link text-white active bg-primary rounded">Dashboard</a>
                    </li>
                    <li class="nav-item mb-2">
                        <a href="/expense" class="nav-link text-white">Expense</a>
                    </li>
                    <li class="nav-item mb-2">
                        <a href="#" class="nav-link text-white">Category</a>
                    </li>
                    <li class="nav-item mb-2">
                        <a href="#" class="nav-link text-white">Settings</a>
                    </li>
                    <li class="nav-item mb-2">
                        <a href="#" class="nav-link text-white bg-danger rounded-3" onClick={logout}>Log Out</a>
                    </li>
                    
                </ul>
            </nav>

            <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4 bg-light">
                <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                    <h1 class="h2">Main Display Area</h1>
                </div>
                <div class="card p-4">
                    <h5>Welcome back!</h5>
                    <p>This area will serve as your dynamic workspace or presentation area while the navigation remains static on the left.</p>
                </div>
            </main>
        </div>
        </>
    )
}