
require("dotenv").config();

const mongoose = require("mongoose");
const Place = require("./models/Place");

const imageUpdates = {
  "Deekshabhoomi": "/images/deekshabhoomi.jpg",
  "Lonar Lake": "/images/lonar.jpg",
  "Gawilgarh Fort": "/images/gawilgarh.jpg",
  "Ramtek Temple": "/images/ramtek.jpg",
  "Markanda Mahadev Temple": "/images/markanda.jpg",
  "Tadoba-Andhari Tiger Reserve": "/images/tadoba.jpg",
  "Sevagram Ashram": "/images/sevagram-ashram.jpg",
  "Chikhaldara Hill Station": "/images/chikhaldara.jpg"
};

async function fixImagePaths() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");

    for (const [name, image] of Object.entries(imageUpdates)) {
      const result = await Place.updateMany(
        { name },
        { $set: { image } }
      );

      console.log(`${name}: ${result.modifiedCount} updated`);
    }

    console.log("Image path update completed.");
  } catch (error) {
    console.error("Update failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

fixImagePaths();
