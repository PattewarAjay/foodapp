const foodModel = require('../models/foodModel')
const orderModel = require('../models/orderModel')
const userModel = require('../models/userModel')

//creating food
const createfoodController=async(req, res)=>{
    try { 
        const {title,description,imageUrl,price,foodTags,category,isAvailable,code,rating,resturant}= req.body
        console.log(title, description, price,resturant)
        if(!title || !description  || !price || !resturant){
            return res.status(400).send({
                success:false,
                message:"provide all data"
            })
        }

        const newfood = new foodModel({title,description,imageUrl,price,foodTags,category,isAvailable,code,rating,resturant})
        await newfood.save()
        res.status(200).send({
            success:true,
            message:"food created succesfully",
            newfood
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in creating food",
            error
        })
    }
}

//get all foods 
const getAllFoodsController =async(req, res)=>{
    try {
        const food= await foodModel.find({})
        if(!food){
            return res.status(400).send({
                success:false,
                message:"food category not found"
            })
        }
        res.status(200).send({
            success:true,
            message:"food found",
            food

        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in getting food",
            error
        })
        
    }

}

//get single food
const getfoodController=async(req, res)=>{
    try {
        const foodid = req.params.id
        console.log(foodid);
        
        if(!foodid){
            return res.status(404).send({
                success:false,
                message:"provide id"
            })
        }
        const food= await foodModel.findById(foodid)
        if(!food){
            return res.status(400).send({
                success:false,
                message:"id not matched"
            })
        }
        res.status(200).send({
            success:true,
            message:"food found",
            food
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in get food",
            error
        })
    }

}

//get food by resturant
const getfoodbyresturant=async(req, res)=>{
    try {
        const resturantid = req.params.id
        console.log(resturantid);
        
        if(!resturantid){
            return res.status(404).send({
                success:false,
                message:"provide res id"
            })
        }
        const food= await foodModel.find({resturant: resturantid})
        if(!food){
            return res.status(400).send({
                success:false,
                message:"id not matched"
            })
        }
        res.status(200).send({
            success:true,
            message:"food found",
            food
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in get food by res",
            error
        })
    }

}

const deletefoodController = async(req, res)=>{
    try {
        const id = req.params.id
                if(!id){
                    return res.status(400).send({
                        success:false,
                        message:"enter id"
                    })
                }
                const food = await foodModel.findById(id)
                if(!food){
                    return res.status(400).send({
                        success:false,
                        message:"no food find by id"
                    })
                }
                await foodModel.findByIdAndDelete(id)
                res.status(200).send({
                    success:true,
                    message:"succesfully deleted"
                })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in deleting food",
            error
        })
    }
}

//ordering food
const orderfoodController=async(req, res)=>{
    try {
        const {cart}= req.body
        if(!cart ){
          return res.status(400).send({
                        success:false,
                        message:"please food cart or payment"
                    })  
        }

        let total=0
        cart.map((i)=>{
            total += i.price

        })

        const neworder = new orderModel({
            foods:cart.map(item => item._id),
            payment: total,
            user : req.user
        })

        

        await neworder.save()

        const user = await userModel.findById(req.user);
    user.orders.push(neworder._id);
    await user.save();
        res.status(200).send({
                    success:true,
                    message:"succesfully Orderd",
                    neworder
                })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in deleting food",
            error
        })
        
    }
}


//order status
const orderStatusController=async(req, res)=>{
    try { 
        const orderId= req.params.id
        if(!orderId){
            return res.status(400).send({
                success:false,
                message:"provide order id"
            })
        }
        const {state} = req.body
        const order = await orderModel.findByIdAndUpdate(orderId, {state},{new: true})
        res.status(200).send({
                success:true,
                message:"order state updated"
            })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in deleting food",
            error
        })
        
    }
}

module.exports={createfoodController,
     getAllFoodsController,
      getfoodController,
       getfoodbyresturant,
        deletefoodController, orderfoodController, orderStatusController}