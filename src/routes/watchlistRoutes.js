import express from 'express';
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchlistController.js';
import { authMiddleware } from '../middleware/authMiddleware.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { addToWatchlistSchema } from '../validators/watchlistValidators.js'

const router = express.Router();

// Protect the route. Only authenticated users can access this route and all routes below it.
router.use(authMiddleware);

// Alternative way to protect the route. Only authenticated users can access this '/' route.
// router.post('/' authMiddleware, addToWatchlist);

//{baseurl}/watchlist/
// Call the validateRequest middleware to validate the request body against the zod schema
// before calling the addToWatchlist controller
router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);

//{baseurl}/watchlist/:id
router.delete('/:id', removeFromWatchlist);

//{baseurl}/watchlist/:id
router.put('/:id', updateWatchlistItem);

export default router;