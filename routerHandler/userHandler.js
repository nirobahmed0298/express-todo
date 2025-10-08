const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();
const userSchema = require('./schema/userSchema')
const User = new mongoose.model("User", userSchema)

//get
router.get('/signup', async (req, res) => {
    try{
        const data = await User.find({username:req.body.username})
        res.status(200).json({"result":data})
    }
    catch(err){
        res.status(500).json({'message':err})
    }
});

// post user
router.post('/signup', async (req, res) => {
    try {
        const hashedPass = await bcrypt.hash(req.body.password, 10)
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashedPass
        })

        await newUser.save();
        res.status(200).json({ 'message': 'SignUp successfully!' });
    } catch (err) {
        res.status(500).json({ 'error': 'SignUp Failed!' });
    }

})
// post login
router.post('/login', async (req, res) => {
    try {
        const user = await User.find({ username: req.body.username });
        if (user && user.length > 0) {
            const isValidPass = await bcrypt.compare(req.body.password, user[0].password)
            if (isValidPass) {
                //token
                const token = jwt.sign({
                    username: user[0].username,
                    id: user[0]._id,
                },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: '1h'

                    })
                res.status(200).json({
                    "access-token": token,
                    "message": "Login SuccessFully!"
                })
            }
            else {
                res.status(401).json({ 'error': 'Login Failed!' });
            }
        }
        else {
            res.status(401).json({ 'error': 'Login Failed!' });
        }
    } catch (err) {
        res.status(401).json({ 'error': 'Login Failed!' });
    }

})


module.exports = router;
