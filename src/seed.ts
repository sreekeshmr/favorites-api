import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { Media, MediaType } from "./entities/Media";

const seedData = [
  {
    title: "Inception",
    type: MediaType.MOVIE,
    director: "Christopher Nolan",
    budget: 160000000,
    location: "USA",
    duration: 148,
    yearTime: 2010,
  },
  {
    title: "The Dark Knight",
    type: MediaType.MOVIE,
    director: "Christopher Nolan",
    budget: 185000000,
    location: "USA",
    duration: 152,
    yearTime: 2008,
  },
  {
    title: "Stranger Things",
    type: MediaType.TV_SHOW,
    director: "The Duffer Brothers",
    budget: 80000000,
    location: "USA",
    duration: 60,
    yearTime: 2016,
  },
  {
    title: "The Crown",
    type: MediaType.TV_SHOW,
    director: "Peter Morgan",
    budget: 130000000,
    location: "UK",
    duration: 55,
    yearTime: 2016,
  },
];

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected for seeding");

    const mediaRepository = AppDataSource.getRepository(Media);

    // Clear existing data
    await mediaRepository.clear();

    // Insert seed data
    for (const mediaData of seedData) {
      const media = mediaRepository.create(mediaData);
      await mediaRepository.save(media);
    }

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();