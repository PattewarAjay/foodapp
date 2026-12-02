const express= require('express');
const { getUserController, updateUserController, resetPasswordControllers, deleteProfileController } = require('../controllers/userController');
const authMiddelware = require('../middlewares/authMiddelware');


const router= express.Router()

router.get('/getuser', authMiddelware ,getUserController )

router.put('/updateUser', authMiddelware, updateUserController)

router.post('/resetPassword', resetPasswordControllers)

router.delete('/deleteuser/:id', deleteProfileController)
module.exports=router