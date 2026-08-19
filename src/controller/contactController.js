import {
    saveContact,
    fetchContacts,
    deleteContactMessage
} from "../Services/contactService.js";

import sendContactEmail from "../Services/emailService.js";

export const createContact = async (req, res, next) => {
    try {

        const {
            name,
            email,
            subject,
            message
        } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const result = await saveContact(
            name,
            email,
            subject,
            message
        );

        await sendContactEmail(
            name,
            email,
            subject,
            message
        );

        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: {
                id: result.insertId
            }
        });

    } catch (error) {

        console.error("Contact submission error:", error);

        next(error);
    }
};


export const getContacts = async (req, res, next) => {
    try {

        const contacts = await fetchContacts();

        res.status(200).json({
            success: true,
            data: contacts
        });

    } catch (error) {

        next(error);
    }
};


export const deleteContact = async (req, res, next) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Contact ID is required"
            });
        }

        const result = await deleteContactMessage(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Contact message not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact message deleted successfully"
        });

    } catch (error) {

        next(error);
    }
};