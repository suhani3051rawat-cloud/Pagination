import mongoose from "mongoose";
const paginationSchema = mongoose.Schema({
    name : {
       type : String,
    },
    email : {
        type : String,
        unique : true,
        required : true
    },
    password : {
        type : String,
    },
    city : {
        type : String,
    }
});
export const paginationModel = mongoose.model('PaginationModel',paginationSchema);