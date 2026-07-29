const express=require("express");
const http=require("http");
const {Server}=require("socket.io");
const path=require("path");
const os=require("os");
const QRCode=require("./vendor/QRCode");
const QRErrorCorrectLevel=require("./vendor/QRCode/QRErrorCorrectLevel");
const app=express();
const server=http.createServer(app);
const io=new Server(server);
const PORT=process.env.PORT||3000;
const sessions=new Map();

app.get("/health",(req,res)=>res.json({ok:true,service:"NeoMonitor Público",version:"2.0",mode:process.env.RENDER?"internet":"local"}));


function localIPv4(){
  const nets=os.networkInterfaces();
  const preferred=[];
  const fallback=[];
  for(const [name,addresses] of Object.entries(nets)){
    for(const item of addresses||[]){
      if(item.family!=="IPv4"||item.internal)continue;
      const entry={name,address:item.address};
      if(/^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[0-1])\./.test(item.address)){
        preferred.push(entry);
      }else{
        fallback.push(entry);
      }
    }
  }
  const all=[...preferred,...fallback];
  const wifi=all.find(x=>/wi-?fi|wlan|wireless/i.test(x.name));
  return (wifi||all[0]||{}).address||"localhost";
}

app.get("/monitor-link",(req,res)=>{
  const code=String(req.query.code||"").trim();
  if(!/^\d{6}$/.test(code))return res.status(400).json({ok:false,error:"Código inválido"});
  const forwardedProto=req.headers["x-forwarded-proto"];
  const protocol=forwardedProto?String(forwardedProto).split(",")[0]:req.protocol;
  let host=req.get("host")||`localhost:${PORT}`;

  if(/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host)){
    const port=host.includes(":")?host.split(":").pop():String(PORT);
    host=`${localIPv4()}:${port}`;
  }

  const url=`${protocol}://${host}/monitor.html?code=${encodeURIComponent(code)}`;
  res.json({ok:true,url,localIp:localIPv4()});
});

app.get("/qr",(req,res)=>{
  try{
    const text=String(req.query.text||"").trim();
    if(!text)return res.status(400).send("Falta el texto del QR");

    const qr=new QRCode(-1,QRErrorCorrectLevel.M);
    qr.addData(text);
    qr.make();

    const count=qr.getModuleCount();
    const margin=4;
    const size=count+margin*2;
    let pathData="";

    for(let row=0;row<count;row++){
      for(let col=0;col<count;col++){
        if(qr.isDark(row,col)){
          pathData+=`M${col+margin},${row+margin}h1v1h-1z`;
        }
      }
    }

    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${pathData}" fill="#07111f"/></svg>`;
    res.set("Cache-Control","no-store");
    res.type("image/svg+xml").send(svg);
  }catch(error){
    console.error("Error QR:",error);
    res.status(500).send("No se pudo generar el QR");
  }
});

app.use(express.static(path.join(__dirname,"public")));

function code(){
  let c;
  do{c=String(Math.floor(100000+Math.random()*900000));}while(sessions.has(c));
  return c;
}
function initial(){return{hr:140,spo2:95,running:false,base:0,started:null,createdAt:Date.now(),lastSeen:Date.now()};}
function elapsed(s){return s.running&&s.started?s.base+(Date.now()-s.started):s.base;}
function pub(s){return{hr:s.hr,spo2:s.spo2,running:s.running,elapsed:elapsed(s)};}
function get(c){if(!sessions.has(c))sessions.set(c,{state:initial()});return sessions.get(c);}

io.on("connection",socket=>{
  socket.on("create-session",reply=>{const c=code();get(c);reply({ok:true,code:c});});
  socket.on("join-session",({code,role},reply)=>{
    code=String(code||"").trim();
    if(!/^\d{6}$/.test(code))return reply({ok:false,error:"Código inválido"});
    if(!sessions.has(code))return reply({ok:false,error:"La sesión no existe o ya terminó"});
    const s=sessions.get(code);socket.join(code);socket.data={code,role};
    reply({ok:true,state:pub(s.state)});io.to(code).emit("state",pub(s.state));
  });
  socket.on("set-vitals",({hr,spo2})=>{
    const c=socket.data.code;if(!c||socket.data.role!=="control")return;
    const s=get(c).state;
    s.lastSeen=Date.now();
    s.hr=Math.max(0,Math.min(240,Math.round(Number(hr))));
    s.spo2=Math.max(0,Math.min(100,Math.round(Number(spo2))));
    io.to(c).emit("state",pub(s));
  });
  socket.on("timer",({cmd})=>{
    const c=socket.data.code;if(!c||socket.data.role!=="control")return;
    const s=get(c).state;
    s.lastSeen=Date.now();
    if(cmd==="start"&&!s.running){s.running=true;s.started=Date.now();}
    if(cmd==="pause"&&s.running){s.base=elapsed(s);s.running=false;s.started=null;}
    if(cmd==="reset"){s.running=false;s.base=0;s.started=null;}
    io.to(c).emit("state",pub(s));
  });
});

server.listen(PORT,"0.0.0.0",()=>console.log(`NeoMonitor: http://localhost:${PORT}`));


setInterval(()=>{
  const now=Date.now();
  for(const [code,session] of sessions){
    if(now-session.state.lastSeen>12*60*60*1000){
      sessions.delete(code);
    }
  }
},30*60*1000);
