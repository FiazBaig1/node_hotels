const mongoose = require('mongoose');

// Define the MongoDB connection URL
const mongoURL = 'mongodb://127.0.0.1:27017/hotles' // Replace 'mydatabase' with your
// Set up MongoDB connection
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology:true
})


// Get the default connecion
// Mongoose maintains a default connection object repreation on the MongoBd connection
const db = mongoose.connection;

// Define event listeners for database connection

db.on('connected',()=>{
    console.log('Connected to MongoDB');
})

db.on('error',()=>{
    console.log(' MongoDB connection error',err);
})

db.on('disconnected',()=>{
    console.log(' MongoDB disconnected');
})


// Expert the database connection

module.exports = db;