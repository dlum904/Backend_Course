import express from 'express';
import "dotenv/config"; // Import the dotenv module and load the environment variables from the .env file
// import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';

import movieRoutes from './routes/movieRoutes.js';	// Import the movieRoutes module
import authRoutes from './routes/authRoutes.js';	// Import the authRoutes module
import watchlistRoutes from './routes/watchlistRoutes.js';	// Import the watchlistRoutes module

// config();			// Load environment variables from .env file.  Commented out due importing at top of page instead.
await connectDB(); 	// Connect to the database when the server starts

// Create an instance of the Express application
const app = express();

// Parse JSON bodies
// Allows the server to parse JSON bodies from the request
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// http://localhost:5001
const PORT = 5001;
app.get('/', (req, res) => {
	// res.send('Hello, World!');
	res.json({ message: 'Hello, World!' });
});

// On unhandled promise rejections, log the error and exit the process
process.on('unhandledRejection', (err) => {
	console.error('Unhandled Rejection:', err);
	disconnectDB(); 	// Disconnect from the database before exiting
	process.exit(1);	// Exit the process with a failure code
});

// On uncaught exceptions, log the error and exit the process
process.on('uncaughtException', (err) => {
	console.error('Uncaught Exception:', err);
	disconnectDB(); 	// Disconnect from the database before exiting
	process.exit(1);	// Exit the process with a failure code
});

// On SIGINT signal (e.g., Ctrl+C), gracefully close the server and disconnect from the database
process.on('SIGINT', async () => {
	console.log('SIGINT signal received: closing HTTP server');
	await disconnectDB(); // Disconnect from the database before exiting
	process.exit(0);			// Exit the process with a success code
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});

// Bind middleware modules to the application with the prefix /movies and /auth
app.use('/movies', movieRoutes);
app.use('/auth', authRoutes);
app.use('/watchlist', watchlistRoutes);



// // Example Chainable route handlers for /novels
// app
// 	.route('/novels')
// 	.get((req, res) => {
// 		res.json({ message: 'List of novels' });
// 	})
// 	.post((req, res) => {
// 		res.json({ message: 'Add a new novel' });
// 	})
// 	.put((req, res) => {
// 		res.json({ message: 'Update a novel' });
// 	})
// 	.delete((req, res) => {
// 		res.json({ message: 'Delete a novel' });
// 	});