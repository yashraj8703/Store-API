require('dotenv').config();

const connectDB = require('./db/connect');
const Product = require('./models/product');
const jsonProduct = require('./products.json');

const start = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    console.log("🗑️ Old products deleted");

    await Product.create(jsonProduct);
    console.log("✅ Products inserted");

    process.exit(0); // exit success

  } catch (error) {
    console.error(error);
    process.exit(1); // exit failure
  }
};

start();
