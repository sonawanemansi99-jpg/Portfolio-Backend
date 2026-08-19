import {
    createContact,
    getAllContacts,
    deleteContactById
} from "../models/contactModel.js";


const saveContact = async (
    name,
    email,
    subject,
    message
) => {

    return await createContact(
        name,
        email,
        subject,
        message
    );
};


const fetchContacts = async () => {

    return await getAllContacts();
};


const deleteContactMessage = async (id) => {

    return await deleteContactById(id);
};


export {
    saveContact,
    fetchContacts,
    deleteContactMessage
};