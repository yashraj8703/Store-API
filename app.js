require("dotenv").config();
require('express-async-errors')

const express =require('express')
const app =express()
const connectDB = require('./db/connect')


const notFound = require('./middleware/not-found')
const errorHandler = require('./middleware/error-handler')

const productRouter = require('./routes/products')

const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json())

//general routes
app.use('/api/v1/products',productRouter)

app.get('/',(req, res)=>{
    res.send('Hello')
})

//ending middlewares
app.use(notFound)
app.use(errorHandler)

const startServer = async () => {
  try {
    // 1️⃣ Connect DB first
    await connectDB();

    // 2️⃣ Start server only after DB connects
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server start failed:", error);
  }
};

startServer();