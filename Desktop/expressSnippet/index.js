import express from 'express';
import router from './src/Routes/authRoutes.js';
import {connectDB} from './src/Config/dbConfig.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectDB();

app.get('/users/:id', (req, res) => {
  res.send({
    "userId": req.params.id,
  });
});

app.get('/', (req, res) => {
    res.send({
      message: 'Welcome to the API',
    });
})

app.use('/users', router);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


