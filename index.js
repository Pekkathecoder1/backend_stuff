const express = require('express')
const app = express();
const morgan = require('morgan');
app.listen(1323,()=>{
    console.log("App is running on localhost 3000");
})
// app.use(morgan('tiny'))
const verify = (req,res,next)=>{
    const {password}=req.query;
    if(password === "boomboom"){
        return next();
    }
    else{
        res.send("NO ACCESS")
    }
}

app.use('/',(req,res,next)=>{
    req.requestTime = Date.now();
    console.log(req.method.toUpperCase(),req.path);
    return next();
})
app.get('/secret',verify,(req,res)=>{
res.send("hahaha")
})
app.get('/',(req,res) =>{
res.send(`HOME PAGE ${req.requestTime}`);
})
app.get('/dogs',(req,res) =>{
res.send("HOME PAGE");
})
app.use((req,res,next)=>{
    req.status(404).send("NOT FOUND!")
    return next();
})
