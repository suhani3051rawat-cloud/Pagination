import { paginationModel } from "../model/userRegisterModel.js";
export const pagination = async (req, res) =>{
    try{
        let page   = Number(req.query.page) ||1;
        let limit  = 5;  
        let totalUser  = await paginationModel.countDocuments();
        let userRecord = await paginationModel.aggregate([
            {
                $skip : ((page - 1)*limit)
            },
            {
                $limit : (limit)
            },
            {
                $project : {
                    password : 0,
                    __v      :0,
                }
            }
        ])
        if(!userRecord){
            return res.json({ 
                message : "User not found"
            });
        }
        return res.json({
            message  : "User list",
            totalUser,
            currentPage: page,
            totalPages: Math.ceil(totalUser / limit),
            userRecord
        });
    }
   catch(error){
      return res.json({
        message : "error",
        error   :  error
      });
    }
}