//experiment=>3

const express = require("express");
const app = express();

//objects


//making internal array
students = [];


//routing started
//creating
app.post("/students", (req, res) => {
  const { name, marks } = req.body;
});

//reading
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

//updating
app.put("/student/:id", (req, res)=>{
    const id = parseInt(req.params.id);
    res.status(200).json({ message: "updated"});
});

//deleting
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  res.status(200).json({ message: "deleted"});
});

// making server
app.listen(8000, () => {
  console.log("server start");
});