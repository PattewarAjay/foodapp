const categoryModel = require('../models/categoryModel')

//creating category
const createCatController=async(req, res)=>{
    try {
        const {title, imageUrl}= req.body
        if(!title){
            res.status(500).send({
            success:false,
            message:"provide titel",
        })
        }
        //saving
        const newcategory= new categoryModel({title,imageUrl})
        await newcategory.save()
        res.status(201).send({
            success:true,
            message:"category created succesfully",
            newcategory
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in creating category",
            error
        })
        
    }

}

//geting all categorys
const getAllCategoryController = async(req, res)=>{
    try {
        const categorys = await categoryModel.find({})
                if(!categorys){
                    return res.status(500).send({
                        success:false,
                        message:"No categorys avaliable"
                    })
                }
                res.status(200).send({
                    success:true,
                    totalcount:categorys.length,
                    categorys
                })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in getting category",
            error
        })
        
    }
}

//updating category
const updatecategory= async(req, res)=>{
    try {
        const id = req.params.id
        console.log(id)
        const {title, imageUrl} = req.body
        const updatecat = await categoryModel.findByIdAndUpdate(id, {title,imageUrl}, {new: true})
        if(!updatecat){
            return res.status(500).send({
                success:false,
                message:"no category found"
            })
        }
        res.status(200).send({
            success:true,
            message:"category updated succesfully",
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in updating category",
            error
        })
        
    }
}

//deleting categorys
const deleteCatController = async(req, res)=>{
    try {
        const id = req.params.id
        if(!id){
            return res.status(400).send({
                success:false,
                message:"enter id"
            })
        }
        const category = await categoryModel.findById(id)
        if(!category){
            return res.status(400).send({
                success:false,
                message:"no category find by id"
            })
        }
        await categoryModel.findByIdAndDelete(id)
        res.status(200).send({
            success:true,
            message:"succesfully deleted"
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in deleting category",
            error
        })
    }
}

module.exports={createCatController, getAllCategoryController, updatecategory, deleteCatController}