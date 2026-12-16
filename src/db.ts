import mysql, { type RowDataPacket } from "mysql2/promise"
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

export const getSumRecords = async (): Promise<number> => {
    const [rows] = await pool.query<RowDataPacket[]>(
        "SELECT COUNT(*) AS count FROM test02"
    )
    return Number(rows[0]?.count ?? 0)
}

export const updateHost = async(ip: string, hostname: string) => {
    const [rows] = await pool.query(
        "UPDATE hosts set hostname=:hostname WHERE ip=:ip",
        {
            hostname: hostname,
            ip: ip
        }
    )
}

export const createLogRecord = async (src_ip: string, msg: string, received: Date) => {
    // 未登録のIPを hosts に登録（登録済みなら何もしない）
    await pool.query(
        "INSERT IGNORE INTO hosts (ip) VALUES (:src_ip)",
        { src_ip: src_ip }
    )
    const [rows] = await pool.query(
        "INSERT INTO test02 (src_ip, msg, received) VALUES (:src_ip, :msg, :received)",
        {
            src_ip: src_ip,
            msg: msg,
            received: received
        }
    )
}