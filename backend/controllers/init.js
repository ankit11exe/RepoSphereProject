const fs = require("fs").promises;
const path = require("path");

async function initRepo(){
    const repoPath = path.resolve(process.cwd(), ".repoSphere"); //.repoSphere is a hidden folder
    const commitsPath = path.join(repoPath, "commits");

    try{
        await fs.mkdir(repoPath, {recursive: true});
        await fs.mkdir(commitsPath, {recursive: true});
        await fs.writeFile(path.join(repoPath, "config.json"), JSON.stringify({bucket: process.env.S3_BUCKET}));
        console.log("Repo Initilised Successfully");
    }
    catch(error){
        console.error("Error while folder creation",error);
    }
}

module.exports = { initRepo };