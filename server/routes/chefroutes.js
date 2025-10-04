import express from 'express';
import upload from '../middlewares/upload.js';
import {
    createmenu,
    getitems,
    getitemById,
    updatedish,
    deletedish
} from '../controller/menucontroller.js';

const chefroutes = express.Router();

// add dish with image
chefroutes.post('/add', upload.single('image'), createmenu);

// Get all dishes
chefroutes.get('/get', getitems);

// Get single dish
chefroutes.get('/update/:id', getitemById);

// Update with optional new image
chefroutes.put('/delete/:id', upload.single('image'), updatedish);

// Delete dish
chefroutes.delete('/:id', deletedish);

export default chefroutes;
