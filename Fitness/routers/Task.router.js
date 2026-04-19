import { Router } from "express";
import Task, { validTask } from "../models/task.model.js";
import User from "../models/user.model.js";
import { validateJoiSchema } from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
import { auth } from "../middlewares/auth.middleware.js";
 
const task = Router();

//מנהל
//הוספת משימה
task.post("/", upload.single("picture"), validateJoiSchema(validTask), async (req, res ,next) => {
   try {
        const { desc, points, ageCategory } = req.body;
        const picture = req.file ? `/pictures/${req.file.filename}` : null;
        const newtask = new Task({ desc, points, ageCategory, picture });
        await newtask.save();
        res.status(201).json(newtask);
      } catch (error) {
        next({ msg: error.message, status: 400, type: 'validation' });
      }
});
//עדכון משימה
task.put("/:id", async (req, res ,next) => {
  try {
    const { id } = req.params;
    const updatedTask = await Task.findByIdAndUpdate( id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedTask) {
      return next({ msg:'task not found', status: 400, type: 'validation' });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});
//מחיקת משימה
task.delete("/:id",async (req, res ,next) => {
  try {
    const { id } = req.params;
    const deletedTask = await  Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return next({ msg:'task not found', status: 400, type: 'validation' });
    }
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});
//משתמש
// עידכון נקודות
// עדכון נקודות למשימה
task.patch("/:id", async (req, res ,next) => {
  try {
    const { id } = req.params;
    const { points } = req.body;
    if (typeof points !== "number") {
      return next({ msg:'יש לספק ערך מספרי לנקודות', status: 400, type: 'validation' });
    }
    const updateTask = await Task.findByIdAndUpdate(
      id,
      { $set: { points } },
      { new: true, runValidators: true }
    );
    if (!updateTask) {
      return next({ msg:'task not found', status: 400, type: 'validation' });
    }
    res.status(200).json(updateTask);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

//הוספת משימה למערך המשימות של הלקוח
task.post("/:userId/:taskId", async (req, res, next) => {
  try {
    const { userId, taskId } = req.params;
    const taskToAdd = await Task.findById(taskId);
    if (!taskToAdd) {
      return next({ msg:'task not found', status: 400, type: 'validation' });
    }
    const updatedUser = await User.findByIdAndUpdate(userId,
      {
        $push: {
          arrTask: {
            _id: taskToAdd._id,
            desc: taskToAdd.desc,
            points: taskToAdd.points,
          },
        },
      },
      { new: true, runValidators: true }
    );
    if (!updatedUser) {
    return  next({ msg: error.message, status: 400, type: 'validation' });
    }
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});
//הצגת המשימות ללקוח
//עשיתי שינוי
task.get("/getTask", async (req, res) => {
  try {
    const alltask=await Task.find();
     res.status(200).json(alltask);
    }
   catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});
// הצגת משימות לפי קטגוריית גיל
task.get("/by-age/:ageCategory", auth, async (req, res, next) => {
  try {
      const { ageCategory } = req.params;
      const tasks = await Task.find({ ageCategory: ageCategory });
      if (!tasks) {
          return next({ msg: 'No tasks found for this age category', status: 404 });
      }
      res.status(200).json(tasks);
  } catch (error) {
      res.status(500).json({ error: { message: error.message } });
  }
});

export default task;