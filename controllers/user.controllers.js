import bcrypt from "bcrypt"
import {User} from "../models/index.js"

export const register = async (req,res) => {
    const {name, email, password} =req.body;
    //hasher le mot de passe
    const mdpHashed = await bcrypt.hash(password,10)
    User.create({
        name,
        email,
        password: mdpHashed
    })
    .then(user => res.status(201).json({message: "utilisateur cree avec succes", user}))
    .catch(err=>  res.status(400).json({error: err.message}));
}
export const login = (req,res) => {}