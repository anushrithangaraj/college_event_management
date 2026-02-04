const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
require('dotenv').config();

const defaultAdmins = [
  {
    email: 'csd@kongu.edu',
    password: 'csd@kongu123',
    department: 'Computer Science Department'
  },
  {
    email: 'ece@kongu.edu',
    password: 'ece@kongu123',
    department: 'Electronics and Communication Engineering'
  },
  {
    email: 'cse@kongu.edu',
    password: 'cse@kongu123',
    department: 'Computer Science and Engineering'
  }
];

const createDefaultAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    for (const adminData of defaultAdmins) {
      const existingAdmin = await Admin.findOne({ email: adminData.email });
      
      if (!existingAdmin) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminData.password, salt);
        
        await Admin.create({
          ...adminData,
          password: hashedPassword
        });
        
        console.log(`Created admin: ${adminData.email}`);
      } else {
        console.log(`Admin already exists: ${adminData.email}`);
      }
    }
    
    console.log('Default admin setup completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating default admins:', error);
    process.exit(1);
  }
};

createDefaultAdmins();