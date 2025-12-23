const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')
const { generateToken } = require('../utils/generateToken')

module.exports.registerUser = function(req, res){
    try {
        let {fullname, email, password} = req.body
        bcrypt.genSalt(10, function(err, salt){
            bcrypt.hash(password, salt, async function(err, hash){
                if(err) return res.send(err.message);
                else{
                    const user = await userModel.create({
                        fullname, email, password: hash
                    })

                    const token = generateToken(user)
                    res.cookie("token", token)
                    // res.send("User created successfully ^_^")
                    // res.redirect("/shop")
                }
            })
        })
    } catch (error) {
        res.send(error.message)
    }
}

module.exports.loginUser = async function(req , res){
    let {email, password} = req.body
    const user = await userModel.findOne({email})
    if (!user) return res.send("User does not exist")
    
    bcrypt.compare(password, user.password, function(err, result){
        if (result) {
            const token = generateToken(user)
            res.cookie("token", token)
            return res.redirect("/shop")
        }
        else {
            req.flash("err", "Invalid email or password");
            return res.redirect("/");
        }
    })
}

module.exports.logout = (req , res) => {
    res.cookie("token", "")
    return res.redirect("/")
}