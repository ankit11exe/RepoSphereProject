const fs = require("fs");
const path = require("path");
const { promisify } = require("util"); //It's a node api which allows us to check for existing things
const {s3, S3_BUCKET} = require("../config/aws-config");

const readdir = promisify(fs.readdir);
const copyFile = promisify(fs.copyFile);

async function revertRepo(commitID){
        const repoPath = path.resolve(process.cwd(), ".repoSphere");
        const commitsPath = path.join(repoPath, "commits");

        try{
            const commitDir = path.join(commitsPath, commitID);
            const files = await readdir(commitDir) ;
            const parentDir = path.resolve(repoPath, "..");

            for(const file of files){
                await copyFile(path.join(commitDir, file), path.join(parentDir, file));
            }
            console.log(`Commit ${commitID} reverted Successfully!!`);
        }
        catch(error){
            console.error("Error reverting the files",error);
        }
};

module.exports = { revertRepo };