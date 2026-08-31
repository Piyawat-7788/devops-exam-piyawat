const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>ระบบบันทึกกิจกรรม (Activity Logging Web App)</h1><p>Status: Running Success!</p>');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});