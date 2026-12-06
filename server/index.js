const express = require("express")
require("dotenv").config()
const cors = require("cors")

// Routes
const healthRoutes = require("./src/routes/health.routes")

// Initializations
const app = express();
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Routing 
app.use("/", healthRoutes)

app.listen(PORT, () => {
    console.log(`server listening at http://localhost:${PORT}`)
})