const testUserController  = (req, res)=>{
    try {
        res.status(200).send('<h1>hi how are you</h1>');
        
    } catch (error) {
        console.log("it is a error", error)
        
    }
}

module.exports={testUserController}