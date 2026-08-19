import db from "../config/db.js";


const createContact = async (
    name,
    email,
    subject,
    message
) => {

    const sql = `
        INSERT INTO contacts
        (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.execute(
        sql,
        [
            name,
            email,
            subject,
            message
        ]
    );

    return result;
};


const getAllContacts = async () => {

    const sql = `
        SELECT *
        FROM contacts
        ORDER BY created_at DESC
    `;

    const [rows] = await db.execute(sql);

    return rows;
};


const deleteContactById = async (id) => {

    const sql = `
        DELETE FROM contacts
        WHERE id = ?
    `;

    const [result] = await db.execute(
        sql,
        [id]
    );

    return result;
};


export {
    createContact,
    getAllContacts,
    deleteContactById
};