import {
    createLogRecord,
    getAllLog,
    updateHost, 
} from "./db.ts"

import dgram from "node:dgram"

const server = dgram.createSocket("udp4")

let buffer = []

server.on('error', (err) => {
    console.error(`server error: ${err}`)
})

server.on('message', async (message, rinfo) => {
    const received = new Date()
    const src_ip = rinfo.address 
    const msg = message.toString()
    createLogRecord(src_ip, msg, received)
    console.log(`from ${src_ip}: ${msg}`)
})

server.on('listening', () => {
    const address = server.address()
    console.log(`server listening ${address.address}:${address.port}`)
})

server.bind(5514)
