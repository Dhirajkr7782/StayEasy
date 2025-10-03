import mongoose, { Schema } from "mongoose";
import passportLocalMongoose from "passport-local-mongoose";

const userSchema = new Schema({
    email:{
        type:String,
        required:true
    },
});

userSchema.plugin(passportLocalMongoose);  //This plugin automatically adds extra fields and methods to your user schema to support authentication (username, password hashing, etc.).

const User = mongoose.model("User",userSchema);
module.exports = User;