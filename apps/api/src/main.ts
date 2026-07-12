import cors from "cors"
import express from "express"
import helmet from "helmet"

import { authRouter } from "./app/routes/auth.routes.js"
import { blogsRouter } from "./app/routes/blogs.routes.js"
import { bookingsRouter } from "./app/routes/bookings.routes.js"
import { clubsRouter } from "./app/routes/clubs.routes.js"
import { courtsRouter } from "./app/routes/courts.routes.js"
import { errorHandler, notFoundHandler } from "./app/middleware/error.middleware.js"
import { env } from "./lib/env.js"

const app = express()

app.use(helmet())
app.use(cors({ origin: env.corsOrigin, credentials: true }))
app.use(express.json())

app.get("/health", (_req, res) => res.json({ status: "ok" }))

app.use("/clubs", clubsRouter)
app.use("/courts", courtsRouter)
app.use("/blogs", blogsRouter)
app.use("/bookings", bookingsRouter)
app.use("/auth", authRouter)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(env.port, () => {
  console.log(`PlayO API listening on http://localhost:${env.port}`)
})
