
import Joi from "joi";
import { model, Schema } from "mongoose";

const orderSchema = new Schema({
  //קוד אוטמוטי
  products:[{
  nameproduct:{type:String},
  amount:{type:Number,min:0},
  price:{type:Number,min:0}  
}],
  //בודק שתאריך ההזמנה קטן מהתאריך הנוכחי או שווה לו
  date: { type: Date,
      validate:{ 
      validator: function(v) { return v <= new Date(); }, 
      message: props => `${props.value} is a future date, which is not allowed!` } }  
});

export const validOrder = {
  NewOrder: Joi.object({
    products: Joi.array().items(
      Joi.object({
        nameproduct: Joi.string().required(),
        amount: Joi.number().min(0).required(),
        price: Joi.number().min(0).required()   
      })
    ).required(),
    price: Joi.number().min(0).required(),     
    date: Joi.date().max('now').required()
  }),
};

export default model("order", orderSchema);