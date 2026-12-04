import mongoose from 'mongoose';
const itemSchema = new mongoose.Schema({dayNumber:{type:Number,required:true,min:1},title:{type:String,required:true,trim:true},location:{type:String,default:''},notes:{type:String,default:''},time:{type:String,default:''}},{timestamps:true});
const schema = new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},title:{type:String,required:true,trim:true},destinationId:{type:mongoose.Schema.Types.ObjectId,ref:'Destination',required:true},startDate:{type:Date,required:true},endDate:{type:Date,required:true},travellers:{type:Number,default:1,min:1,max:30},itinerary:{type:[itemSchema],default:[]}}, {timestamps:true});
export default mongoose.model('Trip',schema);
