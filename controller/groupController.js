const groupModel =require('../models/group')

exports.createGroup = async(req ,res)=>{
    try{
        console.log(req.user)
     const {groupName,contributionAmount,contributionFrequency, payoutFrequency,describedGroup, totalMembers} =req.body
     
     const group = new groupModel({
        groupName,
        contributionAmount,
        members: req.user.id,
        contributionFrequency,
        payoutFrequency,
        describedGroup,
        totalMembers,
        createdBy: req.user.id

})


await group.save()
res.status(201).json({
    message: "created sucessfully",
    data: group
})
    }
catch(error){
    console.ljog(error.message)
    res.status(500).json({
        message: 'Somthing went wrong'
    })
}
    }

exports.getAgroup =async(req ,res)=>{
    try {
           const {id} = req.params

    const oneGroup= await groupModel1.findByid(id).select('describedGroup').select('groupName').select('payoutFrequency')
    res.status (200).json({
        message: 'Group found',
        data: oneGroup

    })
    }
 
    catch(error){
        console.log(error)
        res.status(500).json({
            message:'something went wrong'
        })
        }
    }



// const {grouppName,contributionAmount,contributionFrequency,payoutFrequency,describedGroup,totalMembers} =req.body

// }
// catch(error){
    
// }
// }
