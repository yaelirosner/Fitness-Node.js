import { Router } from "express";
import Gift, { validGift } from "../models/gift.model.js";
import { validateJoiSchema } from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js"; // multer

const gift = Router();

// הוספת הטבה למערכת עם תמונה מהמחשב
gift.post(
  "/addGift",
  upload.single("picture"), // multer מטפל בקובץ
  validateJoiSchema(validGift.addGift), // ולידציה של Joi על שאר השדות
  async (req, res, next) => {
    try {
      // אם נבחר קובץ, נשמור את שמו בשדה picture
      const picture = req.file ? req.file.filename : null;

      const newGift = new Gift({
        ...req.body,
        picture,
      });

      await newGift.save();
      res.status(201).json(newGift);
    } catch (error) {
      next({ msg: error.message, status: 400, type: "validation" });
    }
  }
);

// מחיקת הטבה
gift.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedGift = await Gift.findByIdAndDelete(id);
    if (!deletedGift) {
      return next({ msg: "the gift didn't found", status: 400, type: "validation" });
    }
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

// עדכון הטבה
gift.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedGift = await Gift.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedGift) {
      return next({ msg: "the update failed", status: 400, type: "validation" });
    }
    res.status(200).json(updatedGift);
  } catch (error) {
    res.status(500).json({ error: { message: error.message } });
  }
});

// הצגת הטבות למשתמש
gift.get("/getgifts", async (req, res) => {
  try {
    const allGifts = await Gift.find();
    res.status(200).json(allGifts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default gift;
