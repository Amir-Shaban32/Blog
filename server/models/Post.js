import mongoose,{Schema} from "mongoose";

const blogSchem = new Schema({
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    }
}, { timestamps: true });

export const Post = mongoose.model('Post',blogSchem);