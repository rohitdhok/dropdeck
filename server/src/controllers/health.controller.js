export function healthCheck(req, res) {
    try {
        return res.json({
            success: true,
            status: "api online",
            active_since: process.uptime()
        })
    } catch(e) {
        return res.status(500).json({
            success: false,
            status: "api offline"
        })
    }
}