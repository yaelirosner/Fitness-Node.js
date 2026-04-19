import { Router } from "express";
import User, { validUser,generateToken } from "../models/user.model.js";
import { validateJoiSchema } from "../middlewares/validate.middleware.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { auth } from "../middlewares/auth.middleware.js";

const user = Router();

// הרשמה
user.post("/register",
  validateJoiSchema(validUser.register),
  async (req, res, next) => {
    try {
      const newuser = new User(req.body);
      await newuser.save();
      const token = generateToken(newuser);
      return res.status(201).json({ username: newuser.name, token: token });
    } catch (error) {
     next({ msg: error.message, status: 400, type: 'validation' });
    }
  }
);
// התחברות
user.post("/login", validateJoiSchema(validUser.login), async (req, res, next) => {
  try {
    const { mail, password } = req.body;
    const user = await User.findOne({ mail });
    if (!user) {
      return next({ msg: 'Login failed: user not found', status: 404 });
    }
    const result = await bcrypt.compare(password, user.password);
    if (!result) {
      return next({ msg: 'Login failed: incorrect password', status: 404 });
    }
    const token = generateToken(user);
    return res.json({ username: user.name, token: token, role: user.role });
  } catch (error) {
    // בלוק זה מטפל רק בשגיאות שרת פנימיות
    return next({ msg: 'An internal server error occurred', status: 500 });
  }
});
user.get("/", async (req, res) => {
  try {
    const allusers = await User.find();
    res.status(200).json(allusers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// משיכת פרטי משתמש לפי הטוקן
user.get("/me", auth, async (req, res, next) => {
  try {
      const user = await User.findById(req.user.userid);
      if (!user) {
          return next({ msg: "User not found", status: 404 });
      }
      res.status(200).json({
          _id: user._id,
          name: user.name,
          cat_age: user.cat_age,
          points: user.points ,
         
      });
  } catch (error) {
      next({ msg: "An internal server error occurred", status: 500 });
  }
});

// הוספת משימה למערך המשימות של המשתמש ועדכון הניקוד
user.patch("/add-task/:userId", auth, async (req, res, next) => {
  try {
      const { userId } = req.params;
      const { taskId, taskDesc, taskPoints } = req.body;

      const existingUser = await User.findById(userId);
      if (!existingUser) {
          return next({ msg: "User not found", status: 404 });
      }

      const taskToAdd = {
          _id: taskId,
          desc: taskDesc,
          points: taskPoints
      };

      const updatedUser = await User.findByIdAndUpdate(
          userId,
          {
              $push: { arrTask: taskToAdd },
              $inc: { points: taskPoints }
          },
          { new: true }
      );

      res.status(200).json(updatedUser);
  } catch (error) {
      next({ msg: error.message, status: 500 });
  }
});

// מימוש נקודות בקנייה
user.patch("/use-points/:userId", auth, async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { pointsToUse } = req.body;

    if (!pointsToUse || typeof pointsToUse !== "number" || pointsToUse <= 0) {
      return next({ msg: "מספר נקודות לא תקין", status: 400 });
    }

    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return next({ msg: "User not found", status: 404 });
    }

    if (existingUser.points < pointsToUse) {
      return next({ msg: "אין מספיק נקודות", status: 400 });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $inc: { points: -pointsToUse } },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    next({ msg: error.message, status: 500 });
  }
});
export default user;
