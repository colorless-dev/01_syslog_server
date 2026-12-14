import mysql from "mysql2/promise"
import { loadEnvFile } from 'node:process'

loadEnvFile('./.env')

if(
    process.env.DB_HOST != null &&
    process.env.DB_USER != null &&
    process.env.DB_NAME != null &&
    process.env.DB_PASS != null
){
    console.log(".env file OK")
}else{
    throw new Error(".env file error")
}

const DB_HOST = process.env.DB_HOST
const DB_USER = process.env.DB_USER
const DB_NAME = process.env.DB_NAME
const DB_PASS = process.env.DB_PASS


const pool = mysql.createPool({
    host: DB_HOST,
    user: DB_USER,
    database: DB_NAME,
    password: DB_PASS,
    connectionLimit: 10,
    waitForConnections: true,
    allowPublicKeyRetrieval: true,
    namedPlaceholders: true
})

export const getAllLog = async () => {
    const [rows] = await pool.query(
        "SELECT * FROM test01"
    )
    return rows
}

export const createLogRecord = async (src_ip: string, msg: string) => {
    const [result] = await pool.query(
        "INSERT INTO test01 (src_ip, msg) VALUES (:src_ip, :msg)",
        {
            src_ip: src_ip,
            msg: msg
        }
    )
}


