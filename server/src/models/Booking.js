import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  bookingRef:{type:String,unique:true,index:true}, userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  packageId:{type:mongoose.Schema.Types.ObjectId,ref:'Package',required:true}, startDate:{type:Date,required:true},
  endDate:{type:Date,required:true}, travellers:{type:Number,required:true,min:1,max:30}, total:{type:Number,required:true,min:0},
  status:{type:String,enum:['pending','confirmed','rejected','cancelled','completed'],default:'pending'},
  paymentStatus:{type:String,enum:['simulated-unpaid','simulated-paid','refunded'],default:'simulated-unpaid'},
  specialRequests:{type:String,default:''}
},{timestamps:true});
schema.pre('validate',function(next){if(!this.bookingRef)this.bookingRef='WW-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,7).toUpperCase();next();});
export default mongoose.model('Booking',schema);
