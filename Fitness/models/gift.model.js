import Joi from "joi";
import { model, Schema } from "mongoose";

// מודל Gift מתוקן להעלאת תמונה מהמחשב
const giftSchema = new Schema({
  nameG: { type: String, required: true },
  picture: { type: String }, // שם הקובץ בלבד, אין ולידציה על URL
  points: { type: Number, min: 0, required: true },
  amount: { type: Number, min: 0, required: true },
  price: { type: Number, min: 0, required: true },
});

export const validGift = {
  addGift: Joi.object({
    nameG: Joi.string().required(),
    picture: Joi.string().optional(), // אין צורך בכתובת URL
    points: Joi.number().min(0).required(),
    amount: Joi.number().min(0).required(),
    price: Joi.number().min(0).required(),
  }),
};

export default model("gift", giftSchema);
