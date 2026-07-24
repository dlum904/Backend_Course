import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';


/**
 * Middleware to authenticate the user
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} next - The next function
 * @returns {Object} - The response object
 */
const authMiddleware = async (req, res, next) => {

	const token = req.headers.authorization;

	if (!token) {
		return res.status(401).json({ message: 'Unauthorized' });
	}

	const decoded = jwt.verify(token, process.env.JWT_SECRET);
	
}