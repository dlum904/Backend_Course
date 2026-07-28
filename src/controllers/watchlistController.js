import{ prisma } from '../config/db.js';

/**
 * Adds a movie to the watchlist
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @returns {Object} - The response object
 */
const addToWatchlist = async (req, res) => {

	const body = req.body;
	console.log("watchlistController.js: addToWatchlist called:", body);

	const {movieId, status, rating, notes} = body;
	const userId = req.user.id;

	// Check if title provided
	if (!movieId) {

		return res
			.status(400)
			.json({ message: 'movieId is required' });

	} else {

		const movie = await prisma.movie.findUnique(
			{ where : { id: movieId }}
		)

		// If the movie is not found, return a 404 error
		if (!movie) {

			return res
				.status(404)
				.json({ error: 'Movie not found.' });

		} else {

			// Check if the movie is already in the watchlist
			const existingWatchlist = await prisma.watchlistItem.findUnique({
				where: {
					userId_movieId: {	// userId and movieId are unique together, so we use this syntax to find the existing watchlist item
						userId,
						movieId
					}
				}
			});

			// If the movie is already in the watchlist, return a 400 error
			if (existingWatchlist) {

				return res
					.status(400)
					.json({ error: 'Movie already in the watchlist' });

			} else {

				console.log("Adding movie...");
				
				// Create a new watchlistItem in the database using the Prisma client
				const watchlistItem = await prisma.watchlistItem.create(
					{
						data: {
							userId,
							movieId: movie.id,
							status: status || 'PLANNED',
							rating,
							notes
						}
					}
				);

				return res
					.status(201)
					.json(
						{
							status: "Success",
							data: { watchlistItem }
						}
					)

			}

		}
	}

}

export { addToWatchlist }