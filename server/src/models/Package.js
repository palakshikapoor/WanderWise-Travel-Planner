import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  title:{type:String,required:true,trim:true}, description:{type:String,required:true},
  destinationId:{type:mongoose.Schema.Types.ObjectId,ref:'Destination',required:true},
  providerId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  price:{type:Number,required:true,min:0}, durationDays:{type:Number,required:true,min:1,max:60},
  capacity:{type:Number,default:10,min:1}, inclusions:{type:[String],default:[]},
  image:{type:String,default:''}, status:{type:String,enum:['active','inactive'],default:'active'}
},{timestamps:true});
export default mongoose.model('Package',schema);
