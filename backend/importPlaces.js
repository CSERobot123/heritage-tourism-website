
require("dotenv").config();

const mongoose = require("mongoose");
const Place = require("./models/Place");
const places = require("./data/places.json");

async function importPlaces() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected.");

    let added = 0;
    let skipped = 0;

    for (const place of places) {
      const existingPlace = await Place.findOne({
        name: place.name,
        district: place.district
      });

      if (existingPlace) {
        console.log(`Skipped existing place: ${place.name}`);
        skipped++;
        continue;
      }

      await Place.create(place);
      console.log(`Added: ${place.name}`);
      added++;
    }

    console.log("\nImport completed!");
    console.log(`Added: ${added}`);
    console.log(`Skipped: ${skipped}`);
  } catch (error) {
    console.error("Import failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

importPlaces();
