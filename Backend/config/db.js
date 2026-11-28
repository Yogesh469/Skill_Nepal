
import mongoose from "mongoose";

const connectDb = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    const conn = await mongoose.connect(process.env.Mongo_Url);

    console.log(
        `MongoDB connected successfully: ${conn.connection.host}`
    );

    return conn;
};

export default connectDb;
