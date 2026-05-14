const express = require('express');
const axios = require('axios');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/fun-fact', async (req, res) => {
  try {
    const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random', {
      params: {
        language: 'en',
      },
    });

    res.json({
      fact: response.data.text,
    });
  } catch (error) {
    console.error('Error fetching fun fact:', error);
    res.status(500).json({ error: 'Failed to fetch fun fact' });
  }
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
