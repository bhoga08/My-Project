const express = require("express");
const router = express.Router();


const {
 getDashboardStats,
 getAllUsers,
 deleteUser
} = require("../controllers/admin.controller");



router.get("/dashboard", getDashboardStats);


// Users Routes

router.get("/users", getAllUsers);

router.delete("/users/:id", deleteUser);



module.exports = router;