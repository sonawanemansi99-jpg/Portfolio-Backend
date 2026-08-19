import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findAdminByUsername } from "../models/adminModel.js";

export const authenticateAdmin = async (username, password) => {

    const admin = await findAdminByUsername(username);

    if (!admin) {
        return null;
    }

    const passwordMatch = await bcrypt.compare(
        password,
        admin.password
    );

    if (!passwordMatch) {
        return null;
    }

    const token = jwt.sign(
        {
            id: admin.id,
            username: admin.username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    return token;
};