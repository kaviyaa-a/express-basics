import express from "express";
import cors from "cors";

const app = express();
app.use(cors({origin: "http://localhost:5173"}))
const PORT = 3000;

const users = [
  { id: 1, name: "Priya", city: "Chennai" },
  { id: 2, name: "Arun", city: "Madurai" },
  { id: 3, name: "Kavin", city: "Salem" },
];

app.get('/', (req, res) => {
    res.send("Hello from express");
});

app.get('/api/hello', (req, res) => {
    res.json({msg : "hello", time: new Date().toString()})
})

app.get('/api/users', (req, res) => {
    res.json(users);
})

app.get('/api/users/:id' , (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((u) => u.id === id);

    if(!user){
        return res.status(404).json({msg: "User not found"});
    }

    res.json(user);
})

app.listen(PORT, () => {
    console.log(`server running on localhost:${PORT}`)
})