import React, { useEffect,useState } from "react";
import axios from "axios";
import { useAuth } from "../../authContext";
import { PageHeader } from "@primer/react";
import { Box, Button } from "@primer/react";
import { Link } from "react-router-dom";

import "./auth.css";

const Signup = () => {
    const [ email, setEmail ] = useState("");
    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ loading, setLoading ] = useState(false);

    const { setCurrentUser } = useAuth();

    const handleSignup = async (e) =>{
        e.preventDefault();

        try{
            setLoading(true);
            const res = await axios.post("http://localhost:8080/signup", {
                email: email,
                password: password,
                username: username
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("userId", res.data.userId);

            setCurrentUser(res.data.userId);
            setLoading(false);

            window.location.href = '/';
        }
        catch(err){
            console.error(err);
            alert("SignUp Failed!");
            setLoading(false);
        }
    }
    

    return(
        <div className="login-wrapper">
            <div className="login-logo-container">
                <h3>RepoSphere</h3>
                <img style={{width: "150px", height:"150px", marginBottom:"50px"}} src="./public/rslogo.png" alt="logo" />
                
            </div>

            <div className="login-box-wrapper">
                <div className="login-heading"style={{display:"flex", justifyContent:"center", marginBottom:"10px"}}>
                    <Box sx={{padding: 1}}>
                        <PageHeader>
                            <PageHeader.TitleArea variant="large">
                                <PageHeader.Title>
                                    <b>Sign Up</b>
                                </PageHeader.Title>
                            </PageHeader.TitleArea>
                        </PageHeader>
                    </Box>
                </div>
            

                <div className="login-box">
                    <div className="div">
                        <label className="label" htmlFor="Username">Username</label> <br />
                        <input id="Username" placeholder="Enter Username" 
                            type="text" autoComplete="off" 
                            name="Username" className="input"
                            value={username}
                            onChange={(e)=>setUsername(e.target.value)} 
                        />
                    </div>
                    
                    <div className="div">
                        <label className="label" htmlFor="Username">Email</label> <br />
                        <input id="Email" placeholder="Enter Email" 
                            type="email" autoComplete="off" 
                            name="Email" className="input"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)} 
                        />
                    </div>
                    
                    <div className="div">
                        <label className="label" htmlFor="Username">Password</label> <br />
                        <input id="Password" placeholder="Enter Password" 
                            type="password" autoComplete="off" 
                            name="Password" className="input"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)} 
                        />
                    </div>

                    <button style={{marginLeft:"75px"}} variant="primary" disabled={loading} className="login-btn" onClick={handleSignup}>
                        <b>{loading ? "Loading..." : "Sign Up"}</b>
                    </button>

                    <div className="pass-box" >
                        <p>Already have an account? <Link to={"/auth"}>Login</Link></p>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}

export default Signup;