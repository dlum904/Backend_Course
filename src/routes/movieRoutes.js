import express from 'express';

const router = express.Router();

// GET /movies
router.get('/list', (req, res) => {
	res.json({ message: 'List of movies' });
});

router.post('/add', (req, res) => {
	res.json({ message: 'Add a new movie' });
});

router.put('/update/:id', (req, res) => {
	const { id } = req.params;
	res.json({ message: `Update movie with ID ${id}` });
});

router.delete('/delete/:id', (req, res) => {
	const { id } = req.params;
	res.json({ message: `Delete movie with ID ${id}` });
});


export default router;