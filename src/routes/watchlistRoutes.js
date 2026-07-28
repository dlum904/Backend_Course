import express from 'express';
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchlistController.js';
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = express.Router();

// Protect the route. Only authenticated users can access this route and all routes below it.
router.use(authMiddleware);

// Alternative way to protect the route. Only authenticated users can access this '/' route.
// router.post('/' authMiddleware, addToWatchlist);

router.post('/', addToWatchlist);

//{baseurl}/watchlist/:id
router.delete('/:id', removeFromWatchlist);

//{baseurl}/watchlist/:id
router.put('/:id', updateWatchlistItem);

export default router;