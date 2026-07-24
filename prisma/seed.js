/*
This script is used to seed the database with some sample data.
*/

// Import environment variables and prisma client from the db.js file in the config folder.
// We need to do this because this script is run standalone (not via server.js) and not in the context of the server.
import "dotenv/config";
import { prisma } from '../src/config/db.js';

// The creatorId is the id of the user who created the movies.
const creatorId = "ea2cb7c6-9f78-4cb9-9cf3-d5a89e63c181";

// The movies array contains the movies to be seeded into the database.
const movies = [
  {
    "title": "Reservoir Dogs",
    "overview": "When a simple jewelry heist goes horribly wrong, the surviving criminals begin to suspect that one of them is a police informant.",
    "releaseYear": 1992,
    "genres": ["Crime", "Thriller"],
    "runtime": 99,
		"createdBy": creatorId
  },
  {
    "title": "Pulp Fiction",
    "overview": "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    "releaseYear": 1994,
    "genres": ["Crime", "Drama"],
    "runtime": 154,
		"createdBy": creatorId
  },
  {
    "title": "Jackie Brown",
    "overview": "A middle-aged flight attendant finds herself in the middle of a huge money laundering scheme and must play the FBI and an arms dealer against each other.",
    "releaseYear": 1997,
    "genres": ["Crime", "Drama", "Thriller"],
    "runtime": 154,
		"createdBy": creatorId
  },
  {
    "title": "Kill Bill: Vol. 1",
    "overview": "After awakening from a four-year coma, a former assassin wreaks vengeance on the team of assassins who betrayed her.",
    "releaseYear": 2003,
    "genres": ["Action", "Crime", "Thriller"],
    "runtime": 111,
		"createdBy": creatorId
  },
  {
    "title": "Inglourious Basterds",
    "overview": "In Nazi-occupied France during World War II, a plan to assassinate Nazi leaders by a group of Jewish U.S. soldiers coincides with a theater owner's vengeance.",
    "releaseYear": 2009,
    "genres": ["Adventure", "Drama", "War"],
    "runtime": 153,
		"createdBy": creatorId
  },
  {
    "title": "Django Unchained",
    "overview": "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.",
    "releaseYear": 2012,
    "genres": ["Drama", "Western"],
    "runtime": 165,
		"createdBy": creatorId
  },
  {
    "title": "Once Upon a Time... in Hollywood",
    "overview": "A faded television actor and his stunt double strive to achieve fame and success in the film industry during the final years of Hollywood's Golden Age in 1969.",
    "releaseYear": 2019,
    "genres": ["Comedy", "Drama"],
    "runtime": 161,
		"createdBy": creatorId
  }
]

const main = async () => {

	console.log('Seeding Movies');

	for (const movie of movies) {
		await prisma.movie.create(
			{ data: movie }
		)
		console.log(`Created movie: ${movie.title}`)
	}

	console.log('Seeding Completed');

}

// Run the main function
try {

	main()

} catch (err) {
	
	console.log(`Error Seeding Movies: ${err.message}`);
	process.exit(1); // Exit with error code 1

} finally {

	console.log('Disconnected from Prisma');
	await prisma.$disconnect(); // No matter what, disconnect from Prisma

}