const express = require("express");
const { createUser, getUser, updateUser, deleteUser } = require("../controller/user.contoller");
const router = express.Router();

router.post("/create", createUser);
router.get("/getUser", getUser);
router.put("/updateUser/:id", updateUser);
router.delete("/deleteUser/:id", deleteUser); 

module.exports = router;
