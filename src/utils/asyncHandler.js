const asyncHandler=(requesthandler)=>{
       (req,res,next)=>{
            Promise.resolve(requesthandler(req,res,next)).catch((error)=>next(error))
       }
}



// const asyncHandler=(fn)=>async(req,res,next)=>{
//     try {
        
//     } catch (error) {
//         res.status(error.code||500).json({
//             success:false,
//             message:error.message
//         })
//     }

// }