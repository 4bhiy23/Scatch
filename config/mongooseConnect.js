const mongoose = require('mongoose')

mongoose
.connect(process.env.MONGO_URI)
.then(function(){
    console.log("Mongoose Connected successfully")
})
.catch(function(err){
    console.log(err)
})

module.exports = mongoose.connection