const resturantmodel = require("../models/resturantmodel")

//creating resturant
const createResturantController=async(req, res)=>{
    try {
        const {titel,imageUrl,foods,time,pickup,delivery,isopen,logoUrl,rating,ratingcount,code,coords
        }=req.body
        //validation
        if(!titel || !coords){
            return res.status(500).send({
                success:false,
                message:"provide title and coords"
            })
        }
        const newresturant= new resturantmodel({titel,imageUrl,foods,time,pickup,delivery,isopen,logoUrl,rating,ratingcount,code,coords
        })

        await newresturant.save()
        res.status(200).send({
            success:true,
            message:"resturant created succesfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in creating resturant",
            error
        })
        
    }
}


//gettings resturants
const getResturant=async(req, res)=>{
    try {
        const resturants = await resturantmodel.find({})
        if(!resturants){
            return res.status(500).send({
                success:false,
                message:"No Resturants avaliable"
            })
        }
        res.status(200).send({
            success:true,
            totalcount:resturants.length,
            resturants
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in getting resturant",
            error
        })
        
    }
}


//searching resturant by id
const getResturantByIdController = async(req,res)=>{
    try {
        const resturantid = req.params.Id
        //validation
        if(!resturantid){
            return res.status(501).send({
                success:false,
                message:"provide resturant id "
            })
        }
        const resturant = await resturantmodel.findById(resturantid)
        if(!resturant){
            return res.status(500).send({
                success:false,
                message:"No  123 Resturants avaliable"
            })
        }
         res.status(200).send({
            success:true,
            resturant
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in searching resturant",
            error
        })
        
    }

}

//for deleting user
const deleteresturantController = async(req, res)=>{
    try {
        const resturantId = req.params.Id
        if(!resturantId){
            return res.status(401).send({
                success:false,
                message:"Please provide resturant id"
            })
        }
        if(!resturantId){
            return res.status(400).send({
                success:false,
                message:"No Resturants found "
            })
        }
        await resturantmodel.findByIdAndDelete(resturantId)
        res.status(200).send({
                success:true,
                message:"Deleted Resturant"
            })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in deleting resturant",
            error
        })
        
    }
}


module.exports={createResturantController, getResturant, getResturantByIdController, deleteresturantController}