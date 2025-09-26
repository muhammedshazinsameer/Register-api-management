const UserModel = require('../model/user')
const { hashPassword } = require('../helper/bycrypt')


// Register Endpoint - POST
const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name) {
            return res.json({ error: 'name not provided' });
        }
        if (!password || password.length < 6) {
            return res.json({ error: 'password is not given or is less than 6 charecters ' });
        }
        // check if email is given and unique
        const exist = await UserModel.findOne({ email });
        if (exist) {
            return res.json({ error: 'Email is already taken' });
        }
        // Hash password before saving
        const hashedPassword = await hashPassword(password);
        const user = new UserModel({ name, email, password: hashedPassword });
        await user.save();
        return res.json({ message: 'User registered successfully', user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Register Endpoint - GET (return all users)
const getRegister = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { userRegister, getRegister }