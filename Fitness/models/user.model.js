import Joi from "joi";
import mongoose, { model, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const userSchema = new Schema({
  name: { type: String, required: true },
  mail: {
    type: String,
    match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    unique: true,
    lowercase: true,
    required: true,
  },
  password:{
    type: String,
    required: true,
    min: 8,
  },
  role: {
    type: String,
    required: true,
    enum: ["admin", "user"],
  },
  adress: {
    city: String,
    street: String,
  },
  cat_age: {
    type: String,
    required: true,
    enum: ["oldest", "adult", "younger"],
  },
  weight: {
    type: Number,
    required: true,
    min: [20, "משקל לא יכול להיות קטן מ־20 ק״ג"],
    max: [300, "משקל לא יכול להיות גדול מ־300 ק״ג"],
  },
  height: {
    type: Number,
    required: true,
    min: [50, "גובה לא יכול להיות קטן מ־50 ס״מ"],
    max: [250, "גובה לא יכול להיות גדול מ־250 ס״מ"],
  },
  points: { type: Number, default: 0 },
  arrTask: [
    { _id: mongoose.SchemaTypes.ObjectId, desc: String, points: Number },
  ],
});
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // אם הסיסמה לא השתנתה, לא נעשה hash מחדש
  try {
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(this.password, salt);
    this.password = hash;
    next();
  } catch (err) {
    next(err);
  }
});


// סכמות Joi
export const validUser = {
  login: Joi.object({
    mail: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
  }),
  register: Joi.object({
    name: Joi.string().required(),
    mail: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    adress: Joi.object({
     street: Joi.string(),
     city: Joi.string(),
    }),
    weight: Joi.number().min(20).max(300).required(),
    height: Joi.number().min(50).max(250).required(),
    role: Joi.string().valid("admin", "user").required(),
    cat_age: Joi.string().valid("oldest", "adult", "younger").required(),
  }),
};
export const generateToken = (user) => {
  const payload = {userid: user._id, role: user.role};
  const token= jwt.sign(payload,process.env.JWT_SECRET);
  return token;
}
export default model("user", userSchema);
