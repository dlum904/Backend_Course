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

/**
 * Removes a movie from the watchlist
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @returns {Object} - The response object
 */
const removeFromWatchlist = async (req, res) => {

	console.log("watchlistController.js: removeFromWatchlist called:", req.params);
	console.log("watchlistController.js: req.user:", req.user);

	// Get the watchlistItemId from the request parameters in the URL
	const watchlistItemId = req.params.id;

	// If the watchlistItemId is not provided, return a 400 error
	if (!watchlistItemId) {
		return res
			.status(400)
			.json({ message: "Must include watchlistItemId"});
	}

	// Find the watchlistItem in the database
	const watchlistItem = await prisma.watchlistItem.findUnique({
		where: { id: watchlistItemId }
	})

	// If the watchlistItem is not found, return a 400 error
	if (!watchlistItem) {

		return res
			.status(404)
			.json({ message: "Watchlist item not found." });

	}

	// If the watchlistItem is not owned by the user, return a 403 error
	if (watchlistItem.userId !== req.user.id) {

		return res
			.status(403)
			.json({ error: 'Not allowed to remove this watchlist item.' })

	}

	// Delete the watchlistItem from the database
	const deletedWatchlistItem = await prisma.watchlistItem.delete({
		where: { id: watchlistItemId }
	});

	// Return a success message
	return res
		.status(200)
		.json({
				status: "Success",
				data: { deletedWatchlistItem }
		});
}

/**
 * Updates a watchlist item
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @returns {Object} - The response object
 */
const updateWatchlistItem = async (req, res) => {

	console.log("watchlistController.js: updateWatchlistItem called:", req.body);
	console.log("watchlistController.js: req.user:", req.user);

	const body = req.body;
	const {status, rating, notes} = body;
	const watchlistItemId = req.params.id;

	// Find the watchlistItem in the database
	const watchlistItem = await prisma.watchlistItem.findUnique({
		where: { id: watchlistItemId }
	});

	// If the watchlistItem is not found, return a 404 error
	if (!watchlistItem) {
		return res
			.status(404)
			.json({message: "Watchlist Item not found."});
	}
	
	// If the watchlistItem is not owned by the user, return a 403 error
	if (watchlistItem.userId !== req.user.id) {

		return res
			.status(403)
			.json({ error: 'Not allowed to update this watchlist item.' })

	}

	// Update the watchlistItem in the database
	const updatedWatchlistItem = await prisma.watchlistItem.update({
		where: { id: watchlistItemId },
		data: { status, rating, notes }
	});

	// Return a success message
	return res
		.status(200)
		.json({ status: "Success", data: { updatedWatchlistItem } });

}

export { addToWatchlist, removeFromWatchlist, updateWatchlistItem };