const express = require('express');
const app = express();
const port = 3000
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const path = require('path');
const e = require('express');
const userModel = require('./models/use.model');


app.set('view engine' , "ejs");
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname , 'public')));
app.use(cookieParser())

app.get('/',(req,res)=>{
  res.render('index')
})

app.post('/create' , async (req,res)=>{
  const data = req.body;

  const password = data.password;
  const salt = await bcrypt.genSalt(10);
  const hashPassword =await bcrypt.hash(password , salt)

  const createdUser = await userModel.create({
    username:data.username,
    password : hashPassword,
    email : data.email,
    age : data.age,
  })
  const token = jwt.sign({email : data.email}, "shhhhhhhhhhhuho")
  res.cookie('token' , token)
  res.send("login succesfully ")
})

app.get('/logout' ,(req,res)=>{
  res.cookie('token' , '')
  res.redirect('/')
})

app.get('/login' ,(req,res)=>{
  res.render('login')
})

app.post('/login', async (req, res) => {
  const data = req.body;
  const user = await userModel.findOne({ email: data.email });
  
  if (!user) {
    return res.send('something went wrong');
  }

  const comparePassword = await bcrypt.compare(data.password, user.password);
  
  if (!comparePassword) {
    return res.send('something went wrong!');
  }
  
  const token = jwt.sign({ email: user.email }, "shhhhhhhhhhhuho");
  res.cookie('token', token);
  return res.send("yes you can login");
});

app.listen(port,(req,res)=>{
  console.log(`server is running in the port ${port}`)
})