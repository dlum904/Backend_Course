import { z } from 'zod'; // Use the zod library to create a schema

/**
 * Schema for adding a movie to the watchlist
 * @type {z.ZodSchema}
 */
const addToWatchlistSchema = z.object({
	movieId: z.string().uuid("Invalid movie ID"), // Specify the movie ID as a UUID and return an error if it is invalid
	status: z.enum( // Specify the allowed status with enum
		[
			"PLANNED",
			"WATCHING",
			"COMPLETED",
			"DROPPED"
		])
		.optional(),
	rating: z.coerce	// Convert the rating to a number
		.number()
		.int("Rating must be an integer") // Convert to an integer
		.min(1, "Rating must be between 1 and 10") // Set the minimum rating to 1
		.max(10, "Rating must be between 1 and 10"), // Set the maximum rating to 10
	notes: z.string().optional() // The notes of the movie to add to the watchlist. Optional
})

export { addToWatchlistSchema }