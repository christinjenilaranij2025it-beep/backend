const mongoose = require("mongoose");
let dns= require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
async function connection() {
  await mongoose.connect(process.env.MONGODBURL);
  console.log("MongoDB connected");
}

module.exports = connection;