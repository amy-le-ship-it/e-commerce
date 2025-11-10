import React from "react";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux"
import {logout} from '../redux/Slices/AuthSlice'

function Navbar() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const handleLogout=() => {
      dispatch(logout())
        navigate('/login')
    }
    const handlemodal = () => {
      document.getElementById('addProductModal').showModal();
    }
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">GMMTV-EShop</a>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-24 md:w-auto"
        />
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li onClick={handlemodal}>
              <a>Add Products</a>
            </li>
            <li onClick={handleLogout}>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
