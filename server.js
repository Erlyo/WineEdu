const express = require('express');

const app = express();
const PORT = 3000;

const wineData = {
	italy: require('./data/italy.json'),
};

app.use(express.static('public'));

app.get('/api/regions/:country', (req, res) => {
	const country = req.params.country;
	const data = wineData[country];

	if (!data) {
		return res.status(404).json({ error: 'Country not found' });
	}

	res.json(data);
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});

console.log("Server is running")