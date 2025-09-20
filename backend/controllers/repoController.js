const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");


async function createRepository (req,res){
    const { owner, name, issues, content, description, visibility }= req.body;

    try{
        if(!name){
            return res.status(400).json({message: "Repository name is required!"});
        }
        if(!mongoose.Types.ObjectId.isValid(owner)){
            return res.status(400).json({message: "Invalid User Id!"});
        }
        
        const newRepository = new Repository({
            name,
            description,
            visibility,
            owner,
            content,
            issues,
        });

        const result = await newRepository.save();

        res.status(201).json({message: "Repository created!!",  repositoryID: result._id,});

    }
    catch(error){
        console.error("Error while repository creation",error.message);
        res.status(500).send("Server Error");
    }
};

async function getAllRepositories (req,res){
    try{
        const repositories = await Repository.find({}).populate("owner").populate("issues");
        res.json(repositories);
    }
    catch(error){
        console.error("Error while fetching all repositories",error.message);
        res.status(500).send("Server Error");
    }
};

async function fetchRepositoryById (req,res){
    const { id } = req.params;

    try{
        const repository = await Repository.find({ _id: id }).populate("owner").populate("issues");
        res.json(repository);
    }
    catch(error){
        console.error("Error while fetching all repository by id",error.message);
        res.status(500).send("Server Error");
    }
};

async function fetchRepositoryByName (req,res){
    const { name } = req.params;

    try{
        const repository = await Repository.find({ name: name }).populate("owner").populate("issues");
        res.json(repository);
    }
    catch(error){
        console.error("Error while fetching all repository by id",error.message);
        res.status(500).send("Server Error");
    }
};

async function fetchRepositoriesForCurrentUser (req,res){
    const userId = req.user;

    try{
        const repositories = await Repository.find({owner: (userId)});

        if(!repositories || repositories.length == 0){
            return res.status(404).json({error: "User repository not found!!"});
        }

        res.json({message: "Repositories Found!", repositories});
    }
    catch(error){
        console.error("Error while fetching repository of current user",error.message);
        res.status(500).send("Server Error");
    }
};

async function updateRepositoryById (req,res){
    const { id } = req.params;
    const { content, description } = req.body;

    try{
        const repository = await Repository.findById(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found!!"});
        }

        repository.content.push(content);
        repository.description = description;

        const updateRepository = await repository.save();
        res.json({message: "Repository Updated Successfully!", repository:updateRepository});
    }
    catch(error){
        console.error("Error while updating repository by id",error.message);
        res.status(500).send("Server Error");
    }
};

async function toggleVisibilityById (req,res){
    const { id } = req.params;
    
    try{
        const repository = await Repository.findById(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found!!"});
        }

        repository.visibility = !repository.visibility;

        const updateRepository = await repository.save();
        res.json({message: "Repository Visibility Toggled Successfully!", repository:updateRepository});
    }
    catch(error){
        console.error("Error while toggling repository",error.message);
        res.status(500).send("Server Error");
    }
};

async function deleteRepositoryById (req,res){
    const { id } = req.params;
    
    try{
        const repository = await Repository.findByIdAndDelete(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found!!"});
        }
        res.json({message: "Repository Deleted Successfully!"});
    }
    catch(error){
        console.error("Error while deleting repository",error.message);
        res.status(500).send("Server Error");
    }

};


module.exports = {
    createRepository,
    getAllRepositories,
    fetchRepositoryById,
    fetchRepositoryByName,
    fetchRepositoriesForCurrentUser,
    updateRepositoryById,
    toggleVisibilityById,
    deleteRepositoryById,
};