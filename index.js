const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample user data (later will come from database)
const sampleUser = {
  name: "Aditi Sharma",
  referralCode: "SHE123",
  donations: 8500
};

const leaderboardData = [
  { name: "Aditi", donations: 8500 },
  { name: "Simran", donations: 7200 },
  { name: "Pooja", donations: 6800 },
];

// GET user data
app.get('/api/user', (req, res) => {
  res.json(sampleUser);
});

// GET leaderboard
app.get('/api/leaderboard', (req, res) => {
  res.json(leaderboardData);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
