const fs = require("fs").promises;
const path = require("path");
const { v4:uuidv4 } = require("uuid");

async function commitRepo(message){
    const repoPath = path.resolve(process.cwd(), ".repoSphere");
    const stagedPath = path.join(repoPath, "stage");
    const commitPath = path.join(repoPath, "commits");

    try
    {
        const commitID = uuidv4();
        const commitDir = path.join(commitPath, commitID);
        await fs.mkdir(commitDir, {recursive: true});

        const files = await fs.readdir(stagedPath); //Will read all the files which are avail in the staging dir
        for(const file of files ){
            await fs.copyFile(path.join(stagedPath, file), path.join(commitDir, file));
        }

        await fs.writeFile(
            path.join(commitDir, "commit.json"), 
            JSON.stringify({ message, date: new Date().toISOString})
        );

        console.log(`Commit ${commitID} successfully created with message: ${message}`);
    }
    catch(error){
        console.error("Error committing files",error);
    }
};

module.exports = { commitRepo };

