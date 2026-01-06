const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

/* 👇👇👇
   رابط MongoDB مباشر بدون .env
*/
const MONGO_URI = 'mongodb+srv://user123:password123@cluster0.mongodb.net/securitylog?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB connection error:', err));

/* 👇 نموذج اللوج */
const { Schema, model } = mongoose;

const logSchema = new Schema({
  type: String,
  user: String,
  action: String,
  createdAt: { type: Date, default: Date.now }
});

const Log = model('Log', logSchema);

app.use(express.json());
app.use(express.static('public'));

/* استقبال اللوج */
app.post('/log', async (req, res) => {
  try {
    const log = await Log.create({
      type: req.body.type,
      user: req.body.user,
      action: req.body.action
    });

    io.emit('newLog', log);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

/* Render بياخد PORT تلقائي */
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
