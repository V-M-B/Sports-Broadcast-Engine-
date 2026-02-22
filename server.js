import { WebSocketServer } from "ws";

const ws= new WebSocketServer({port:8080});

// connection event this is fired when one on e conn is estb 
ws.on('connection',(socket,request)=>{
    const ip=request.socket.remoteAddress;

    socket.on('message',(rawdata)=>{ //on msg reciver

        // rawdata is a buffer so we need to convert it to string
        const message=rawdata.toString();

        console.log({rawdata})
        
        // 0: CONNECTING
        // 1: OPEN
        // 2: CLOSING
        // 3: CLOSED

        wss.clients.forEach((client)=>{
            if(client.readyState===WebSocket.OPEN)client.send(`server Brodcast: ${message}`)
        });
    });

    // error event is fired when there is an error in the connection
    socket.on('error',(err)=>{
        console.log(`Error ${err} from ${ip}`);
    })

    // close event is fired when the connection is closed by either client or server
    socket.on('close',(code,reason)=>{
        console.log(`Connection closed from ${ip} with code ${code} and reason ${reason}`);
    });
})





console.log("first backend dev ")

