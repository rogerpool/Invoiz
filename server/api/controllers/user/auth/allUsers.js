import { UserModel } from "../../../models/user/index.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await UserModel.find(); // fetch all docs from "users" collection
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}