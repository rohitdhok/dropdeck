const { healthCheck } = require("../controllers/health.controller")

const router = require("express").Router()

router.get("/api/health", healthCheck)

module.exports = router