const express = require('express');

const app = express();  //sever instance created

app.get('/', (req, res) => {    //req is the request object and res is the response object
    res.send('Hello World!');
});

app.get('/about', (req,res) => {
    res.send('This is the about page'); 
});

app.listen(3000);   //sever started