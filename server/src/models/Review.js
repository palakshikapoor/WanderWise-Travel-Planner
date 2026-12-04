import mongoose from 'mongoose';
const schema = new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},packageId:{type:mongoose.Schema.Types.ObjectId,ref:'Package',required:true},rating:{type:Number,required:true,min:1,max:5},comment:{type:String,required:true,trim:true,maxlength:1000}}, {timestamps:true});
schema.index({userId:1,packageId:1},{unique:true});
export default mongoose.model('Review',schema);
