const express= require('express');

const authMiddelware = require('../middlewares/authMiddelware');
const { createfoodController, getAllFoodsController, getfoodController, getfoodbyresturant, deletefoodController, orderfoodController, orderStatusController } = require('../controllers/foodController');
const adminMiddelware = require('../middlewares/adminMiddelware');

const router= express.Router()

router.post('/create',  authMiddelware,createfoodController )

router.get('/getAll', getAllFoodsController )

router.get('/getfood/:id', getfoodController)

router.get('/getbyresturant/:id', getfoodbyresturant)

router.delete('/delete/:id', authMiddelware,  deletefoodController )

//order route
router.post('/placeorder', authMiddelware,  orderfoodController)

//order status
router.post('/orderstatus/:id', authMiddelware, adminMiddelware,orderStatusController)

module.exports=router