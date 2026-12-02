const express= require('express');
const app=express();
const cors= require('cors');
const morgan=require('morgan');
const connectDb = require('./config/db');
const { registerController } = require('./controllers/authControllers');
const dotenv = require('dotenv');


dotenv.config();
connectDb();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/v1/test', require('./routes/testroutes'))
app.use('/api/v1/auth', require('./routes/authroutes'))
app.use('/api/v1/user', require('./routes/userroutes'))
app.use('/api/v1/resturant', require('./routes/resturantroutes'))
app.use('/api/v1/category', require('./routes/categoryroutes'))
app.use('/api/v1/food', require('./routes/foodroutes'))

app.get("/", function(req, res){
    res.send("hello")
})

app.listen(3000, function(err){
    console.log("its working");
})