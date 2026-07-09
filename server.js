const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
const MONGO_URI = 'mongodb://127.0.0.1:27017/assurx';
let isMongoConnected = false;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB.');
    isMongoConnected = true;
  })
  .catch(err => {
    console.warn('MongoDB connection failed. Falling back to local JSON database. Error:', err.message);
  });

// Schema definition
const callbackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String },
  city: { type: String },
  selectedService: { type: String },
  message: { type: String },
  status: { type: String, default: 'Pending' },
  createdDate: { type: Date, default: Date.now }
});

const Callback = mongoose.model('Callback', callbackSchema);

// JSON file database fallback path
const localDbPath = path.join(__dirname, 'js', 'callbacks-db.json');

// Ensure parent directory exists for fallback JSON db
if (!fs.existsSync(path.dirname(localDbPath))) {
  fs.mkdirSync(path.dirname(localDbPath), { recursive: true });
}

// Read from JSON helper
function getLocalCallbacks() {
  if (!fs.existsSync(localDbPath)) {
    fs.writeFileSync(localDbPath, '[]', 'utf8');
  }
  try {
    return JSON.parse(fs.readFileSync(localDbPath, 'utf8'));
  } catch (e) {
    return [];
  }
}

// Write to JSON helper
function saveLocalCallbacks(data) {
  fs.writeFileSync(localDbPath, JSON.stringify(data, null, 2), 'utf8');
}

// 1. POST /api/callback
app.post('/api/callback', async (req, res) => {
  const { name, mobile, email, city, selectedService, message } = req.body;

  if (!name || !mobile) {
    return res.status(400).json({ error: 'Name and Mobile Number are required.' });
  }

  const newRequest = {
    name,
    mobile,
    email: email || '',
    city: city || '',
    selectedService: selectedService || '',
    message: message || '',
    status: 'Pending',
    createdDate: new Date()
  };

  if (isMongoConnected) {
    try {
      const doc = await Callback.create(newRequest);
      return res.status(201).json(doc);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save to database.' });
    }
  } else {
    const list = getLocalCallbacks();
    newRequest._id = Date.now().toString(); // unique string ID for local storage
    list.push(newRequest);
    saveLocalCallbacks(list);
    return res.status(201).json(newRequest);
  }
});

// 2. GET /api/admin/callbacks
app.get('/api/admin/callbacks', async (req, res) => {
  if (isMongoConnected) {
    try {
      const docs = await Callback.find().sort({ createdDate: -1 });
      return res.json(docs);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to retrieve records.' });
    }
  } else {
    const list = getLocalCallbacks();
    // Sort descending by date
    list.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
    return res.json(list);
  }
});

// 3. PUT /api/admin/callbacks/:id
app.put('/api/admin/callbacks/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required.' });
  }

  if (isMongoConnected) {
    try {
      const doc = await Callback.findByIdAndUpdate(id, { status }, { new: true });
      if (!doc) {
        return res.status(404).json({ error: 'Record not found.' });
      }
      return res.json(doc);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to update record.' });
    }
  } else {
    const list = getLocalCallbacks();
    const idx = list.findIndex(item => item._id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Record not found.' });
    }
    list[idx].status = status;
    saveLocalCallbacks(list);
    return res.json(list[idx]);
  }
});

// 4. DELETE /api/admin/callbacks/:id
app.delete('/api/admin/callbacks/:id', async (req, res) => {
  const { id } = req.params;

  if (isMongoConnected) {
    try {
      const doc = await Callback.findByIdAndDelete(id);
      if (!doc) {
        return res.status(404).json({ error: 'Record not found.' });
      }
      return res.json({ success: true, message: 'Record deleted.' });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to delete record.' });
    }
  } else {
    const list = getLocalCallbacks();
    const filtered = list.filter(item => item._id !== id);
    if (filtered.length === list.length) {
      return res.status(404).json({ error: 'Record not found.' });
    }
    saveLocalCallbacks(filtered);
    return res.json({ success: true, message: 'Record deleted.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
