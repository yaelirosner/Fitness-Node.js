import mongoose from "mongoose";
import User from "../models/user.model.js";
import Task from "../models/task.model.js";
import Gift from "../models/gift.model.js";
import Order from "../models/order.model.js";

export async function connectDB(dbname) {
  try {
    // אם הדטהבייס קיים - מתחבר אליו
    // אחרת - יוצר חדש
    const DB_URI = `mongodb://localhost:27017/${dbname}`;
    await mongoose.connect(DB_URI);
    console.log("mongo connected successfully");
  } catch (error) {
    console.log("ERROR", error.message);
  }
}

// async function main() {
//   try {
//     await connectDB("fitnessDB");
//     // CRUD - Create, Read, Update, Delete
//     // ============= Create =============
//     // יצירת מוצר חדש באוויר בצורה סינכרונית
//     const newP = new User({
//       name: "Hilla",
//       mail: "rivky.aa@gmail.com",
//       password: "12345678",
//       adress: { city: "BB", street: "Hevron" },
//       role: "user",
//       cat_age: "younger",
//       weight: 52,
//       height: 168,
//       points: "0",
//     });
//     // שמירה בתוך הדטהבייס בצורה אסינכרונית
//     await newP.save();
//     console.log(newP);
//   } catch (error) {
//     console.log(error.message);
//   }
// }
// main();
