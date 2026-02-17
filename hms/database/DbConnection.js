import mongoose from "mongoose";

/**
 * -----------------------------------------
 * Database Connection Function
 * -----------------------------------------
 * This function connects the application
 * to the MongoDB database using mongoose.
 * The connection string (MONGO_URI) is 
 * stored in environment variables.
 */
export const DbConnection = () => {
    mongoose.connect(process.env.MONGO_URI, {
        // Set the database name where all collections will be stored
        dbName: "MERN_STACK_HOSPITAL_MANAGEMENT_SYSTEM"
    })
    .then(() => {
        // Runs if the connection is successful
        console.log("✅ Connected to MongoDB database");
    })
    .catch((err) => {
        // Runs if there’s any error during connection
        console.log(`❌ Error while connecting to database: ${err}`);
    });
};
