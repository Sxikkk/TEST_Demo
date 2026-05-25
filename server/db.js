import {Pool} from 'pg'

const targetDb = 'demotest'

const PgPool = new Pool({
    host: 'localhost',
    port: 5433,
    user: 'postgres',
    password: 'admin',
    database: targetDb
})

const initPool = new Pool({
    host: 'localhost',
    port: 5433,
    user: 'postgres',
    password: 'admin',
    database: 'postgres'
})

export const initDb = async () => {
    try {
        await initPool.connect().then(() => console.log("target DB connected"));
        const chek = "SELECT 1 FROM pg_database WHERE datname = $1"
        const res = await initPool.query(chek, [targetDb])
        if (res.rowCount === 0) {
            await initPool.query(`CREATE DATABASE demotest`)
            await PgPool.connect().then(() => console.log("target DB connected"))
            return;
        }
        await PgPool.connect().then(() => console.log("target DB connected"))
        return;
    } catch (e) {
        console.log(e)
    }
} 
