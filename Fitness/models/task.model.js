import Joi from "joi";
import mongoose, { model, Schema } from "mongoose";


const taskSchema = new Schema({
    //קוד אוטמוטי
    desc: { type: String, required: true },
    points: { type: Number, default: 0, required: true},
    ageCategory: {
        type: String,
        required: true,
        enum: ["oldest", "adult", "younger"],
    },
    picture: { type: String },
});

export const validTask = Joi.object({
    desc: Joi.string().min(5).required(),
    ageCategory: Joi.string().valid("oldest", "adult", "younger").required(),
    points: Joi.number().required(),
     picture: Joi.string().optional(), 
});

export default model("task", taskSchema);