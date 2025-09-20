import React, { useEffect, useState } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";
import axios from "axios";

const Dashboard = () => {

    const [ repositories, setRepositories ] = useState([]);
    const [ searchQuery, setSearchQuery ] = useState("");
    const [ suggestedRepositories, setSuggestedRepositories ] = useState([]);
    const [ searchResults, setSearchResults ] = useState([]);

    useEffect(()=>{
        const userId = localStorage.getItem("userId");
        
        const fetchRepositories = async ()=>{
        try {
            const response =  await axios.get(`http://localhost:8080/repo/user/${userId}`);

            //const data = await response.json();
            console.log(response.data);
            setRepositories(Array.isArray(response.data) ? response.data : []);
            }
            catch(error){
            console.error("Error while fetching repositories", error)
            }
        };

        const fetchSuggestedRepositories = async ()=>{
        try {
            const response =  await axios.get (`http://localhost:8080/repo/all`);

            //const data = await response.json();
            setSuggestedRepositories(Array.isArray(response.data) ? response.data : []);
            //console.log(suggestedRepositories);
            
            }
            catch(error){
            console.error("Error while fetching repositories", error)
            }
        };
        
        
        fetchRepositories();
        fetchSuggestedRepositories();
    },[]);

    useEffect(()=>{
        if(searchQuery == ''){
            setSearchResults(repositories);
        }
        else{
            const filteredRepo = repositories.filter(repo=> repo.name.toLowerCase().includes(searchQuery.toLowerCase()));
            setSearchResults(filteredRepo);
        }
    },[searchQuery, repositories])

    return(
        <><Navbar/>
        <section id="dashboard">
            <aside className="left-container">
                <h3>Suggested Repositories</h3> <hr />
                {suggestedRepositories.map((repo)=>{
                    return(<div>
                        <h4>{repo.name}</h4>
                        
                    </div>
                );
                })}
            </aside>
            <main className="main-container">
                <h2>Your Repositories</h2>
                <div id="search">
                    <input className="input" type="text" name="" id="" value={searchQuery} 
                    placeholder="Search..."
                    onChange={(e)=>setSearchQuery(e.target.value)}/>
                </div> <hr />

                
                {searchResults.map((repo)=>{
                    return(<div>
                        <h4>{repo.name}</h4>
                        <p>{repo.description}</p>
                    </div>
                );
                })}
            </main>
            <aside className="right-container">
                <h3>Upcoming Events</h3> <hr />
                <ul>
                    <li><p>Tech Conference - 16 Mar</p></li>
                    <li><p>Dev Meetup - 22 Mar</p></li>
                    <li><p>React Summit - 29 Mar</p></li>
                </ul>
            </aside>
        </section>
        </>
    );
}

export default Dashboard;