const express = require("express");
const multer = require("multer");
const path = require("path");
const peopleData = require("./data");

const app = express();
const PORT = 3000;

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "images"));
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});
const upload = multer({ storage });

// Upload route
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const filename = req.file.originalname.trim();
  console.log("Uploaded filename:", filename);

  // Directly check from data.js
  const person = peopleData[filename];
  console.log("Uploaded filename:",person);


  if (person) {
    return res.json({ success: true, data: person });
  } else {
    return res.json({ success: false, message: "Person not found in database" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
