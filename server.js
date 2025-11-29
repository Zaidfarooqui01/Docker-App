const express = require("express"); //importing express module
const app = express(); //creating express app
const path = require("path"); //importing path module
const MongoClient = require("mongodb").MongoClient; //importing mongodb module

const PORT = process.env.PORT || 5050; //defining port number (if deployed on cloud, use process.env.PORT then fallback to 5050)
app.use(express.urlencoded({ extended: true })); //middleware to parse urlencoded data
app.use(express.static("public")); //serving static files from public directory

const MONGO_URL = "mongodb://admin:qwerty@localhost:27017"; //mongodb connection url
const client = new MongoClient(MONGO_URL); //creating mongodb client

//GET all users
app.get("/getUsers", async (req, res) => {
    await client.connect(URL);
    await client.connect(MONGO_URL);
    console.log('Connected successfully to server');

    const db = client.db("docker-db");
    const data = await db.collection('users').find({}).toArray();
    
    client.close();
    res.send(data);
});

//POST new user
app.post("/addUser", async (req, res) => {
    const userObj = req.body;
    console.log(req.body);
    await client.connect(URL);
    await client.connect(MONGO_URL);
    console.log('Connected successfully to server');

    const db = client.db("docker-db");
    const data = await db.collection('users').insertOne(userObj);
    console.log(data);
    console.log("data inserted in DB");
    client.close();
    // send response so browser form submission completes
    res.send('User added');
});


app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});