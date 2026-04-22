/* =========================
   SUPABASE CONNECT
========================= */
const supabaseClient = supabase.createClient(
  "https://eoiaedrvtggqavitwdkt.supabase.co",
  "sb_publishable_Q_Zj1mt63hMvXxkownxq_w_haTdIWlO"
);

/* DEFAULT ADMIN KEY */
if(!localStorage.getItem("adminKey")){
    localStorage.setItem("adminKey","13947052");
}

/* =========================
   ADMIN POPUP
========================= */
function openAdmin(){
    document.getElementById("adminPopup").style.display="flex";
}

function closeAdmin(){
    document.getElementById("adminPopup").style.display="none";
}

function checkAdmin(){
    let key = document.getElementById("adminInput").value;
    let saved = localStorage.getItem("adminKey");

    if(key === saved){
        closeAdmin();

        let win = window.open("admin.html","_blank");

        if(!win){
            window.location.href="admin.html";
        }
    }else{
        alert("Wrong Key ❌");
    }
}

/* =========================
   USER BUTTON
========================= */
function openUser(){
    let win = window.open("user.html","_blank");

    if(!win){
        window.location.href="user.html";
    }
}

/* =========================
   LOAD FILES
========================= */
async function loadFiles(){
    let list=document.getElementById("fileList");
    list.innerHTML="";

    let { data } = await supabaseClient
        .from("files")
        .select("*");

    data.forEach(f=>{
        let div=document.createElement("div");
        div.className="file-card";

        div.innerHTML=`
        <b>${f.name}</b><br>
        ${f.grade} | ${f.subject} | ${f.year}<br>
        ${f.description}<br>
        <a href="${f.file_url}" download>
            <button class="download-btn">Download</button>
        </a>
        `;

        list.appendChild(div);
    });
}

/* =========================
   PARTICLES
========================= */
const canvas=document.getElementById("particles");
const ctx=canvas.getContext("2d");

canvas.width=innerWidth;
canvas.height=innerHeight;

let particles=[];

class P{
    constructor(x,y){
        this.x=x;
        this.y=y;
        this.dx=(Math.random()-0.5)*2;
        this.dy=(Math.random()-0.5)*2;
        this.s=Math.random()*3;
    }
    draw(){
        ctx.fillStyle="#00f0ff";
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.s,0,Math.PI*2);
        ctx.fill();
    }
    update(){
        this.x+=this.dx;
        this.y+=this.dy;

        if(this.x<0||this.x>canvas.width) this.dx*=-1;
        if(this.y<0||this.y>canvas.height) this.dy*=-1;

        this.draw();
    }
}

function init(){
    for(let i=0;i<120;i++){
        particles.push(new P(
            Math.random()*canvas.width,
            Math.random()*canvas.height
        ));
    }
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>p.update());
    requestAnimationFrame(animate);
}

init();
animate();
loadFiles();