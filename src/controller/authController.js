import { authenticateAdmin } from "../Services/authService.js";

export const login = async (req, res, next) => {

    try {

        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        const token = await authenticateAdmin(
            username,
            password
        );

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        next(error);
    }
};