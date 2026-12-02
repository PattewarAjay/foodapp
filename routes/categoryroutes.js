const express= require('express');

const authMiddelware = require('../middlewares/authMiddelware');
const { createCatController, getAllCategoryController, updatecategory, deleteCatController } = require('../controllers/categoryController');

const router= express.Router()

router.post('/create',authMiddelware, createCatController )

router.get('/getcategorys', getAllCategoryController )

router.put('/updatecategory/:id', authMiddelware, updatecategory )

router.delete('/delete/:id', authMiddelware, deleteCatController)
module.exports=router