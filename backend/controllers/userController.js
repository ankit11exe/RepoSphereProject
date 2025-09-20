const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { MongoClient, ReturnDocument } = require("mongodb");
const { Token } = require("aws-sdk");
require("dotenv").config();
const uri = process.env.MONGO_URI;
var ObjectId = require("mongodb").ObjectId;

let client;

async function connectClient(){
    if(!client){
        client = new MongoClient(uri, {
            useNewUrlParser: true, 
            useUnifiedTopology: true
        });
        await client.connect();
    }
}

async function signup (req,res) {
    const { username, password, email } = req.body;
    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        const user = await usersCollection.findOne({username});
        if (user){
            return res.status(400).json({message: "User already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            username,
            password: hashedPassword,
            email,
            repositories: [],
            followedUsers: [],
            starRepos: [],
        }
        const result = await usersCollection.insertOne(newUser);
        const token = jwt.sign({id: result.insertedId}, process.env.JWT_SECRET_KEY, {expiresIn:"1h"});
        
        res.json({token, userId:result.insertedId});
    }
    catch(error){
        console.error("Error while signing up",error.message);
        res.status(500).send("Server Error");
    }
};

async function login (req,res){
    const { email, password } = req.body;
    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        const user = await usersCollection.findOne({email});
        if (!user){
            return res.status(400).json({message: "!! Invalid Credentials !!"});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch){
            return res.status(400).json({message: "!! Invalid Credentials !!"});
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET_KEY, {expiresIn:"1h"});
        res.json({token, userId:user._id});
    }
    catch(error){
        console.error("Error while log in",error.message);
        res.status(500).send("Server Error");
    }
};

async function getAllUsers (req,res){
    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        const users = await usersCollection.find({}).toArray();
        res.json(users);
    }
    catch(error){
        console.error("Error while fetching all users",error.message);
        res.status(500).send("Server Error");
    }
};

async function getUserProfile (req,res){
    const currentID = req.params.id;

    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        const user =  await usersCollection.findOne({
            _id: new ObjectId(currentID),
        });

        if (!user){
            return res.status(404).json({message: "!! User Not Found !!"});
        }

        res.send(user);
    }
    catch(error){
        console.error("Error while fetching all users",error.message);
        res.status(500).send("Server Error");
    }
};

async function updateUserProfile (req,res){
    const currentID = req.params.id;
    const { email, password } = req.body; 
    
    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        let updateField= {email};
        if(password){
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            updateField.password =hashedPassword;     
        } 
        
        const result= await usersCollection.findOneAndUpdate({
            _id: new ObjectId(currentID), 
        }, {$set: updateField}, {returnDocument: "after"});
        if(!result.value){
            return res.status(404).json({message: "!! User Not Found !!"});
        }
        res.send(result.value);

    }
    catch(error){
        console.error("Error while updating user",error.message);
        res.status(500).send("Server Error");
    }

};

async function deleteUserProfile (req,res){
    const currentID = req.params.id;

    try{
        await connectClient();
        const db = client.db("RepoSphereDB");
        const usersCollection = db.collection("users");

        const result = await usersCollection.deleteOne({
            _id: new ObjectId(currentID), 
        });
        
        if(result.deleteCount == 0){
            return res.status(404).json({message: "!! User Not Found !!"});
        }
        res.json({message: "User has been deleted successfully!!"});
    }
    catch(error){
        console.error("Error while deleting user",error.message);
        res.status(500).send("Server Error");
    }
    res.send("Profile deleted!!");
}; 

module.exports = {
    getAllUsers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
};