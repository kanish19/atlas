const express = require("express");
const mongoose = require("mongoose");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://kanishkani252_db_user:kanish123@cluster0.clbrbtt.mongodb.net/internshipDB?retryWrites=true&w=majority")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  name:String,
  age:Number,
  city:String
});

const User = mongoose.model("User", userSchema);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users
 */
app.get("/users", async(req,res)=>{
  const users = await User.find();
  res.json(users);
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     responses:
 *       200:
 *         description: User created
 */
app.post("/users", async(req,res)=>{
  const user = new User(req.body);
  const savedUser = await user.save();
  res.json(savedUser);
});

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user
 */
app.put("/users/:id", async(req,res)=>{
  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );
  res.json(updatedUser);
});

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user
 */
app.delete("/users/:id", async(req,res)=>{
  await User.findByIdAndDelete(req.params.id);
  res.json({message:"User deleted"});
});


// Swagger setup
const options = {
  definition:{
    openapi:"3.0.0",
    info:{
      title:"User API",
      version:"1.0.0"
    },
    servers:[
      {url:"http://localhost:3000"}
    ]
  },
  apis:["./server.js"]
};

const swaggerSpec = swaggerJsdoc(options);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// Server
app.listen(3000, ()=>{
  console.log("Server running on port 3000");
});