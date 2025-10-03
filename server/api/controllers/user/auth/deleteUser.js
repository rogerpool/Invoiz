import { UserModel } from "../../../models/user/userModel";

export const deleteUser =  async (req, res) => {
    let id = req.params.id
    try {
        const deletedUser = await UserModel.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted", user: deletedUser });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};