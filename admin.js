/* =========================
   SUPABASE CONNECT
========================= */
const supabaseClient = supabase.createClient(
  "https://eoiaedrvtggqavitwdkt.supabase.co",
  "sb_publishable_Q_Zj1mt63hMvXxkownxq_w_haTdIWlO"
);

/* ADMIN KEY */
if(!localStorage.getItem("adminKey")){
    localStorage.setItem("adminKey","13947052");
}

/* NOTIFY */
function notify(msg){
    let n=document.getElementById("notify");
    n.innerText=msg;
    setTimeout(()=>n.innerText="",2000);
}

/* UPLOAD POPUP */
function openUpload(){ document.getElementById("uploadPopup").style.display="flex"; }
function closeUpload(){ document.getElementById("uploadPopup").style.display="none"; }

/* =========================
   UPLOAD
========================= */
async function saveFile(){
    let file=document.getElementById("fileInput").files[0];
    let grade=document.getElementById("grade").value;
    let subject=document.getElementById("subject").value;
    let year=document.getElementById("year").value;
    let desc=document.getElementById("desc").value;

    if(!file) return notify("Select file ❌");

    let fileName = Date.now()+"_"+file.name;

    let { error } = await supabaseClient.storage
        .from("files")
        .upload(fileName, file);

    if(error){
        console.log(error);
        return notify("Upload failed ❌");
    }

    let { data } = supabaseClient.storage
        .from("files")
        .getPublicUrl(fileName);

    let fileUrl = data.publicUrl;

    await supabaseClient.from("files").insert([{
        name:file.name,
        grade,
        subject,
        year,
        description:desc,
        file_url:fileUrl
    }]);

    notify("Uploaded 🚀");
    closeUpload();
    loadFiles();
}

/* =========================
   LOAD FILES
========================= */
async function loadFiles(){
    let list=document.getElementById("fileList");
    list.innerHTML="";

    let { data } = await supabaseClient.from("files").select("*");

    data.forEach(f=>{
        let div=document.createElement("div");
        div.className="file-card";

        div.innerHTML=`
        <b>${f.name}</b><br>
        ${f.grade} | ${f.subject} | ${f.year}<br>
        ${f.description}<br>
        <a href="${f.file_url}" target="_blank">Open</a><br>
        <button class="delete-btn" onclick="showDelete('${f.id}')">Delete</button>
        `;

        list.appendChild(div);
    });
}

/* DELETE */
let deleteId=null;

function showDelete(id){
    deleteId=id;
    document.getElementById("deletePopup").style.display="flex";
}

function cancelDelete(){
    document.getElementById("deletePopup").style.display="none";
}

async function confirmDelete(){
    await supabaseClient.from("files").delete().eq("id",deleteId);
    notify("Deleted ❌");
    cancelDelete();
    loadFiles();
}

/* =========================
   RESET KEY (FIXED)
========================= */
let step=0, temp="";

function resetKey(){
    step=0;
    document.getElementById("resetPopup").style.display="flex";
    document.getElementById("resetTitle").innerText="Enter Old Key";
    document.getElementById("resetInput").value="";
}

function closeReset(){
    document.getElementById("resetPopup").style.display="none";
}

function confirmReset(){
    let input=document.getElementById("resetInput").value;
    let saved=localStorage.getItem("adminKey");

    if(step===0){
        if(input===saved){
            step=1;
            document.getElementById("resetTitle").innerText="Enter New Key";
            document.getElementById("resetInput").value="";
        }else notify("Wrong Key ❌");
    }
    else if(step===1){
        temp=input;
        step=2;
        document.getElementById("resetTitle").innerText="Re-enter New Key";
        document.getElementById("resetInput").value="";
    }
    else{
        if(input===temp){
            localStorage.setItem("adminKey",temp);
            notify("Key Updated 🔄");
            closeReset();
        }else notify("Mismatch ❌");
    }
}

/* INIT */
loadFiles();