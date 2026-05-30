require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const morgan = require('morgan')
const ticketRoutes = require('./routes/tickets')
const authRoutes = require('./routes/auth')

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Failed to connect to MongoDB', err))

app.use('/api/auth', authRoutes)
app.use('/api/tickets', ticketRoutes)

app.use((err, req, res, next) => {
  const status = err.status || 500
  res.status(status).json({ message: err.message })
})

const PORT = process.env.PORT || 5000
const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

process.on('SIGTERM', async () => {
  console.log('Shutting down...')
  await mongoose.connection.close()
  server.close()
  process.exit(0)
})