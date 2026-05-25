import express from 'express'
import session from 'express-session'
import cors from 'cors';
import { initDb } from './db.js'

const app = express()

app.use(express.json());
app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false
}))
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))

const authCheck = async (req, res, next) => {
    if (req.session.login !== null) return next();
    return res.status(403).send({ message: "Войдите в систему" })
}

const adminCheck = async (req, res, next) => {
    if (req.session.login !== null && req.session.isAdmin) return next()
    return res.status(403).send({ message: "Досутп запрещен" })
}


app.listen(3000, async () => {
    await initDb().then(() => "DB ready");
    console.log("server on http://localhost:3000")
})