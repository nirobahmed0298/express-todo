const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv')
const todoHandler = require('./routerHandler/todoHandler')
const userHandler = require('./routerHandler/userHandler')

// express app initialize
const app = express();
dotenv.config();
app.use(express.json())

// database connection with mongoose
mongoose.connect("mongodb://localhost/todos",
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }
)
    .then(() => { console.log('Mongoose connection successfully'); })
    .catch((err) => { console.log(err); })
// app router
app.use('/todo', todoHandler)
app.use('/user', userHandler)

// default errorHandler

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    res.status(500).json({ error: err.message || err });
};

app.use(errorHandler)

app.listen(3000, () => {
    console.log('Listen Port Running');
})