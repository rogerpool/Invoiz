import { UserModel } from "../../../models/user/index.js";

export const activeUser =  async (req, res) => {
    let id = req.params.id
    let {userStatus} = req.body
    try {
        const updatedUser = await UserModel.findByIdAndUpdate(
            id,
            { active: userStatus },
            { new: true } // Return the updated document
        );

        if (!updatedUser) {
            console.log('User not found');
            return;
        }

        console.log(`User ${updatedUser.user_name} is now ${userStatus ? 'Active' : 'Inactive'}`);
    } catch (err) {
        console.error(err);
    }
};