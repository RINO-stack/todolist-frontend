import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FaListAlt, FaSignOutAlt } from "react-icons/fa";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!"
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token"); 
        Swal.fire({
          title: "Logged Out!",
          text: "You have been logged out successfully.",
          icon: "success",
          timer: 1500, 
          showConfirmButton: false
        });
        navigate("/signin"); 
      }
    });
  };

  return (
       <nav className="navbar bg-primary p-2 sticky-top">
        <div className="container d-flex justify-content-between">
          <h1 className="navbar-brand text-white fs-1 fw-bolder" >
            <FaListAlt style={{ marginRight: "10px" }} />TODO LIST APP
          </h1>
          <button className="btn btn-danger" onClick={handleLogout}>
            <FaSignOutAlt style={{ marginRight: "6px" }} />Logout
          </button>
        </div>
      </nav>
  );
}
