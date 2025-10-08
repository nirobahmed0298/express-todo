const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const todoSchema = require('./schema/todoSchema')
const cheekLogin = require('../middleware/cheekLogin')
const Todo = new mongoose.model("Todo", todoSchema)

// GET ALL TODO
router.get('/', cheekLogin, async (req, res) => {
    try {
        const data = await Todo.find({ status: "active" })
            .select({ _id: 0, date: 0 });

        res.status(200).json({
            result: data,
            message: "Success"
        });
    } catch (error) {
        res.status(500).json({
            error: 'There was a server side error!'
        });
    }
});

// GET ONE TODO
router.get('/:id', async (req, res) => {
    try {
        let data = await Todo.findById({ _id: req.params.id }).select({ _id: 0, date: 0 });
        res.status(200).json({
            result: data, message: 'There was show single todo'
        })
    }
    catch {
        res.status(500).json({
            error: "There was a server side error!"
        });
    }
})

// POST TODO
router.post('/', async (req, res) => {
    const todo = new Todo(req.body);
    try {
        await todo.save();
        res.status(200).json({ message: 'Todo was inserted successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'There was a server side error!' });
    }

})

// POST ALL TODO
router.post('/all', async (req, res) => {
    try {
        await Todo.insertMany(req.body);
        res.status(200).json({ message: 'Todo ware inserted successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'There ware a server side error!' });
    }
})

// PUT ALL TODO
router.put('/:id', async (req, res) => {
    try {
        await Todo.updateOne(
            {
                _id: req.params.id
            },
            {
                $set: {
                    status: 'inactive'
                }
            });
        res.status(200).json({ message: 'Todo was update successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'There was a server side error!' });
    }
})

// DELETE ALL TODO
router.delete('/:id', async (req, res) => {
    try {
        await Todo.findByIdAndDelete(
            {
                _id: req.params.id
            });
        res.status(200).json({ message: 'Todo was delete successfully!' });
    } catch (err) {
        res.status(500).json({ error: 'There was a server side error!' });
    }
})

module.exports = router;
