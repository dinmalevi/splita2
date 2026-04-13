const jwt = require('jsonwebtoken')

    exports.authenication =async(req,res,next)=>{
   try{
    const token = req.headers.authorization.split("")[1]
if (!token){
    res.status(400).json({
        message: "token validation failed"
    })
}
const ValidToken = await jwt.verify(token, process.env.SECRET_KEY, (err, data)=>{
    if(err){
        console.log(err.message)
        return res.status(400).json({
            message: 'token validation failed'
        })
        
    }
    req.user = data
        next()
})
 }catch(error){
    res.status(500).json({
        message: 'soemething went wrong'
    })

 }
}