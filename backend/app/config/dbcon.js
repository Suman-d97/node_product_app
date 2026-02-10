require("dotenv").config();

const mongoose = require("mongoose");

const URL = process.env.MONGODB_URL;

const DataBaseConnection = async () => {
  try {
    const conn = await mongoose.connect(URL);
    if (conn) {
      console.log("Database Connected!");
    } else {
      console.log("Unable to connect the database");
    }
  } catch (error) {
      if (err) {
    console.log("Unable to run the server");
  } else {
    console.log(`server is running in the port: ${port}`);
  }
  }
};

module.exports = DataBaseConnection
