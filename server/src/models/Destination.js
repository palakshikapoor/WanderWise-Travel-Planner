import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true}, country:{type:String,required:true,trim:true},
  description:{type:String,required:true}, image:{type:String,default:''},
  category:{type:String,default:'City'}, bestSeason:{type:String,default:'Year-round'},
  highlights:{type:[String],default:[]}, createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
},{timestamps:true});
schema.index({name:'text',country:'text',description:'text'});
export default mongoose.model('Destination',schema);
