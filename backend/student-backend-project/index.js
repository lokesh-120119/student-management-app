console.log("INDEX FILE LOADED")

const express = require("express");
const app = express();

const studentRoutes = require('./routes/studentRoutes');

app.use(express.json());


app.use('/students', studentRoutes);


app.get("/", (req, res) => {
  res.send("student management API is running");
});

 
app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});
