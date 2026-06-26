import { CreateUser } from "../Repository/userRepo.js";
import bcrypt from "bcrypt";
import { GetUserByEmail } from "../Repository/userRepo.js";
import { generateToken } from "../Utils/jwt.js";

export const registerUser = async (userData) => {
    try {
        const existingUser = await GetUserByEmail(userData.email);
        if (existingUser) {
            throw new Error("User already exists");
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const user = await CreateUser({
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
        });
        return user;
    } catch (error) {
        console.log(error.message);
        throw new Error(error.message);
    }
}

export const loginUser = async (email, password) => {
    try {
        const user = await GetUserByEmail(email);
        if (!user) {
            throw new Error("User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }

        const token = generateToken(user);

        return {
            user: {
                id: user._id,
                email: user.email,
                name: user.name
            },
            token
        };
    } catch (error) {
        throw new Error(error.message);
    }
}