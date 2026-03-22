
function log(msg){
const logs=document.getElementById("logs");
logs.innerHTML += msg+"<br>";
logs.scrollTop = logs.scrollHeight;
document.getElementById("beep").play();
}

function progress(){
return new Promise(resolve=>{
let w=0;
const bar=document.getElementById("bar");
const int=setInterval(()=>{
w+=5;
bar.style.width=w+"%";
if(w>=100){clearInterval(int);resolve();}
},100);
});
}

async function startScan(){
document.getElementById("logs").innerHTML="";
log("Initializing system...");
await progress();

log("Connecting to breach database...");
await new Promise(r=>setTimeout(r,500));

log("Scanning...");
await progress();

const email=document.getElementById("email").value;

const res=await fetch("/scan",{
method:"POST",
headers:{"Content-Type":"application/json"},
body: JSON.stringify({email})
});

const data=await res.json();

if(!data.found){
log("No breach detected.");
document.getElementById("result").innerHTML="<h2 style='color:green'>SAFE</h2>";
}else{
log("Breach detected!");
document.getElementById("result").innerHTML=`
<h2 style='color:red'>${data.level}</h2>
<p>Occurrences: ${data.count}</p>
`;
}
}
