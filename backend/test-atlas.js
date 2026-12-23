require("dotenv").config();
const mongoose = require("mongoose");

async function test() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    });
    console.log("CONNECTED!");
  } catch (error) {
    console.log("MAIN ERROR:", error.message);

    if (error.reason?.servers) {
      for (const [host, server] of error.reason.servers) {
        console.log("\nHOST:", host);
        console.log("ERROR:", server.error?.message || "No server error");
      }
    }
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

test();