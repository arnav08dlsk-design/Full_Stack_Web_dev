const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect('mongodb+srv://arnav08dlsk_db_user:63pe9DR8UUcqW7BS@cluster0.xy1be2z.mongodb.net/?appName=Cluster0');
        console.log('Connected to DB');
    }
    catch (error) {
        console.log(error);
    }
}


connectDB();

const userSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
    }
);

const User = mongoose.model('User', userSchema);

async function insert_user() {
    await User.create({ name: 'John', age: 30 });
    console.log("User inserted");
}

insert_user();
