const supabaseClient = supabase.createClient(
  "https://eoiaedrvtggqavitwdkt.supabase.co",
  "sb_publishable_Q_Zj1mt63hMvXxkownxq_w_haTdIWlO"
);

let allFiles = [];

/* LOAD FILES */
async function loadFiles(){
    let list=document.getElementById("fileList");
    list.innerHTML="";

    let { data } = await supabaseClient
        .from("files")
        .select("*");

    allFiles = data;
    showFiles(data);
}

/* SHOW FILES */
function showFiles(data){
    let list=document.getElementById("fileList");
    list.innerHTML="";

    data.forEach(f=>{
        let div=document.createElement("div");
        div.className="file-card";

        div.innerHTML=`
        <b>${f.name}</b><br>
        ${f.grade} | ${f.subject} | ${f.year}<br>
        ${f.description}<br>
        <button class="download-btn" onclick="downloadFile('${f.file_url}','${f.name}')">Download</button>
        `;

        list.appendChild(div);
    });
}

/* FORCE DOWNLOAD */
function downloadFile(url, name){
    fetch(url)
    .then(res => res.blob())
    .then(blob => {
        let link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    })
    .catch(()=>{
        alert("Download failed ❌");
    });
}

/* SEARCH */
document.getElementById("searchInput").addEventListener("input", function(){
    let value = this.value.toLowerCase();

    let filtered = allFiles.filter(f =>
        f.name.toLowerCase().includes(value) ||
        f.subject.toLowerCase().includes(value) ||
        f.grade.toLowerCase().includes(value)
    );

    showFiles(filtered);
});

/* PARTICLES */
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