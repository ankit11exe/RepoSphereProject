import React, {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Profile.css";
import Navbar from "../Navbar";
import { UnderlineNav } from "@primer/react";
import { BookIcon, RepoIcon } from "@primer/octicons-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../authContext";


const Profile = () => {
    const navigate = useNavigate();
    const [userDetails,setUserDetails] = useState({username:"username"});
    const { setCurrentUser } = useAuth();

    useEffect(()=>{
        const fetchUserDetails = async () => {
            const userId = localStorage.getItem("userId");

            if(userId){
                try{
                    const response = await axios.get(`http://localhost:8080/userProfile/${userId}`);
                    setUserDetails(response.data);

                }
                catch(error){
                    console.error("Error while fetching user detail", error);
                }
            }
        };
        fetchUserDetails();
    },[]);

    return (
        <>
            <Navbar/>
            <UnderlineNav aria-label="Repository">
                <UnderlineNav.Item aria-label="page" icon={BookIcon}
                    sx={{backgroundColor: "transparent", color: "white",
                    "&:hover":{textDecoration: "underline", color:"white"},}}>
                        Overview
                </UnderlineNav.Item>
            

                <UnderlineNav.Item 
                    onClick={()=>navigate("/repo")}
                    icon={RepoIcon}
                    sx={{backgroundColor: "transparent", color: "whitesmoke",
                        "&:hover":{textDecoration: "underline", color:"white"},
                    }} >
                        Starred Repositories
                </UnderlineNav.Item>
            </UnderlineNav>

            <Link style={{position:"relative", bottom:"60px", left:"300px"}}>
                    <button onClick={()=>{localStorage.removeItem("token");
                                        localStorage.removeItem("userId");
                                        setCurrentUser(null);
                                        window.location.href="/auth";
                                    }} 
                        style={{backgroundColor:"crimson", 
                        width:"80px", height:"30px", display:"flex", justifyContent:"center", 
                        alignItems:"center"}}>
                        Logout</button>
            </Link>

            <div className="profile-page-wrapper">
                <div className="user-profile-section">
                    <div className="profile-image">

                    </div>

                    <div className="name">
                        <h3>{userDetails.username}</h3>
                    </div>

                    <button className="follow-btn">Follow</button>

                    <div className="follower">
                        <p>11 Followers</p>
                        <p>25 Following</p>
                    </div>

                </div>

            </div>

        </>
    );
}

export default Profile;