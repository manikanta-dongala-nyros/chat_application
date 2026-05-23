import express from "express";
const router = express.Router();

router.get("/send", (req, res) => {
  res.send("Send Message endpoint");
});

router.get("/update", (req, res) => {
  res.send("Update message endpoint");
});

router.get("/delete", (req, res) => {
  res.send("Delete message endpoint");
});

export default router;
