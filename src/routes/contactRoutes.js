import express from "express";

import {
    createContact,
    getContacts,
    deleteContact
} from "../controller/contactController.js";

import authenticate from "../middleware/authMiddleware.js";

const router = express.Router();


// Public
router.post("/", createContact);


// Admin only
router.get("/", authenticate, getContacts);


// Admin only
router.delete("/:id", authenticate, deleteContact);


export default router;