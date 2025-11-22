const mongoose = require('mongoose');
const { isEmail } = require('validator');

// const userSchema = new mongoose.Schema({
//   pseudo: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   role: { type: String, enum: ['client', 'producteur', 'admin'], default: 'client' }
// });

// module.exports = mongoose.model('User', userSchema);


const userSchema = new mongoose.Schema({
  pseudo: { 
    type: String,
     trim: true, 
     minlength: 2,
      maxlength: 100, 
      required: true
     },
  email: { 
    type: String,
     unique: true,
     trim: true,
     required: true,
     lowercase: true,
     validate: [isEmail, 'Email Invalide'],
      minlength: 5,
      maxlength: 100,
   },
  password: {
     type: String,
     minlength: 5,
     required: true,

   },
  role: {
     type: String,
     enum: ['client', 'producteur', 'admin'],
     default: 'client'
   }
});

module.exports = mongoose.model('User', userSchema);