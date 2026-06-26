import User from "../Modal/userSchema.js";

export const CreateUser = async (userData) => {
    const newUser = new User(userData);
    return await newUser.save();
}

export const GetUserByEmail = async (email) => {
    const user = User.findOne({ email });
    return user;
}