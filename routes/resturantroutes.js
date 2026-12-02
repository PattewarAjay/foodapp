const express= require('express');

const authMiddelware = require('../middlewares/authMiddelware');
const { createResturantController, getResturant, getResturantByIdController, deleteresturantController } = require('../controllers/resturantController');

const router= express.Router()


router.post('/createResturant', authMiddelware, createResturantController )

router.get('/getResturant', getResturant)

router.get('/get/:Id', getResturantByIdController)

router.delete('/delete/:Id', authMiddelware, deleteresturantController)
module.exports=router