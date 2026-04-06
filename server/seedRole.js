require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const updateRole = async () => {
  const email = process.argv[2];
  const role = process.argv[3];

  if (!email || !role) {
    console.log('Usage: node seedRole.js <email> <role>');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/codearena', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to DB');

    const user = await User.findOneAndUpdate({ email }, { role }, { new: true });
    
    if (user) {
      console.log(`Successfully updated ${email} to role: ${user.role}`);
    } else {
      console.log(`User with email ${email} not found.`);
    }

  } catch (err) {
    console.error('Error updating role:', err);
  } finally {
    mongoose.connection.close();
  }
};

updateRole();
