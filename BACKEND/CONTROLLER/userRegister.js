import { paginationModel } from "../model/userRegisterModel.js";
import bcrypt from 'bcrypt';
export const userRegister = async (req,res) =>{
    try {
        let{name, email, password, city} = req.body;
        let findUser = await paginationModel.findOne({
            email
        });
        if(findUser){
            return res.json({
                message : "Email already exist"
            });
        } 
        let hashPassword = await bcrypt.hash(password,10);
        let user = await paginationModel.create({
            name,
            email,
            password : hashPassword,
            city
        });
        res.json({ 
            message : "User register successfully",   
        });    
        
    } catch (error) {
        return res.json({
            message : "User not registered yet",
            Error   : error
        });
    }
}