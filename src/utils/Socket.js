import { io } from "socket.io-client";

let skt;


export const init = () => {
    skt = io("http://localhost:8000")
    return skt;
}

export const getIO = () => {
    if (!skt) {
        console.log("IO ERROR ")
        throw new Error('Socket.io not initialized!');
    }
    return skt;
}