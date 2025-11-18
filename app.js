const express=require('express');
const app=express();
const port =3000;
const mongoose=require('mongoose');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const multer = require('multer');
app.use(express.json());
// Middleware
 app.use(cors()); 

app.use('/files', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect( 'mongodb://localhost:27017/portfolio_db')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));
  
const projectRouter=require('./projects.js');
const skillsRouter=require('./skills.js');
const homeRouter=require('./home.js');
const contactsRouter=require('./contacts.js');
const servicesRouter=require('./services.js');
app.use('/projects',projectRouter);
app.use('/skills',skillsRouter);
app.use('/home',homeRouter);
app.use('/contacts',contactsRouter);
app.use('/services',servicesRouter)
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});