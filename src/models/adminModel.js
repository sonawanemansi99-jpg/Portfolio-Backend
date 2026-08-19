import db from "../config/db.js";

export const findAdminByUsername = async (username) => {
    const [rows] = await db.execute(
        "SELECT * FROM admins WHERE username = ?",
        [username]
    );

    return rows[0];
};