import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


const Navbar = () =>{
    return (
    <nav>
        <Link to={"/"}>
            <div>
                <img style={{width: "50px", height:"50px", display:"flex",
                     justifyContent:"center", alignItems:"center", marginTop:"5px",marginLeft:"20px"}} src="./public/rslogo.png" alt="logo" />
                <h3>RepoSphere</h3>
            </div>
        </Link>

        <div>
            <Link to={"/create"}>
                <h6>Create Repository</h6>
            </Link>

            <Link to={"/profile"}>
                <h6>Profile</h6>
            </Link>
        </div>
    </nav>
    );
}

export default Navbar;