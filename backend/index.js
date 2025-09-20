const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const http = require("http");
const { Server } = require("socket.io");
const mainRouter = require("./routes/main.router");

require("dotenv").config();

const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");
 
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pushRepo } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");
const { Socket } = require("dgram");

yargs(hideBin(process.argv))
.command('start', "Starts a new server",{}, startServer)
.command('init', "Initilise new repository",{}, initRepo)
.command('add <file>', "Add a file to repository",(yargs)=>{ yargs.positional("file", 
    {
        describe: "File to add to staging area",
        type: "string"
    }) }, 
    (argv) => { addRepo(argv.file); } 
)
.command('commit <message>', "Commit the staged file",(yargs)=>{ yargs.positional("message", 
    {
        describe: "Commit message",
        type: "string"
    }) }, 
    (argv) => { commitRepo(argv.message); } 
)
.command('push', "Push commits to S3",{}, pushRepo)
.command('pull', "Pull commits from S3",{}, pullRepo)
.command('revert <commitID>', "Revert to specific commit",(yargs)=>{ yargs.positional("commitID", 
    {
        describe: "Revert message",
        type: "string"
    }) }, 
    (argv) => { revertRepo(argv.commitID); }
)

.demandCommand(1, "You need to enter atleast One Commmand")
.help()
.argv;


function startServer(){
    const app = express();
    const port = process.env.PORT || 8080;

    app.use(bodyParser.json());
    app.use(express.json());

    const mongoURI = process.env.MONGO_URI;

    mongoose.connect(mongoURI)
    .then(()=> console.log("MongoDB Connection Successful!!"))
    .catch((error)=> console.error("MongoDB Connection Failed!!", error));

    app.use(cors({origin:("*")}));

    app.use("/", mainRouter);

    let user= "test";
    const httpServer = http.createServer(app);
    const io = new Server(httpServer, {
        cors:{
            origin: "*",
            methods: ["GET", "POST"],
        },
    });

    io.on("connection", (socket)=>{
        socket.on("Join Room", (userID)=>{
            user = userID;
            console.log("------------");
            console.log(user);
            console.log("------------");
            socket.join(userID);
        })
    });

    const db = mongoose.connection;

    db.once("open", async()=>{
        console.log("CRUD Operation called");
    });

    httpServer.listen(port, ()=>{
        console.log(`Server is listening to the port ${port}`);
    });
}


