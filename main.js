<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Fantasma Sensi 5.0 👻</title>

<style>
body{
margin:0;
font-family:Arial;
color:white;
text-align:center;
background:url("fundo.jpg") no-repeat center center fixed;
background-size:cover;
}

/* OVERLAY ESCURO */
body::before{
content:"";
position:fixed;
width:100%;
height:100%;
background:rgba(0,0,0,0.75);
z-index:-1;
}

/* ANIMAÇÃO PISCANDO */
@keyframes piscar{
0%{text-shadow:0 0 5px #a020f0,0 0 10px #a020f0;}
50%{text-shadow:0 0 20px #ff00ff,0 0 40px #ff00ff;}
100%{text-shadow:0 0 5px #a020f0,0 0 10px #a020f0;}
}

h1{
padding:20px;
animation:piscar 1.5s infinite;
}

.top1{
animation:piscar 1.2s infinite;
font-weight:bold;
color:#ff00ff;
}

/* LOADING */
#loadingScreen{
position:fixed;
width:100%;
height:100%;
background:black;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
}

.loading-bar{
width:80%;
height:25px;
background:#222;
border-radius:20px;
overflow:hidden;
margin-top:20px;
}

.loading-fill{
height:100%;
width:0%;
background:linear-gradient(90deg,#00ff88,#a020f0);
}

#ativarBtn{
margin-top:20px;
padding:12px 25px;
background:#00ff88;
color:black;
font-weight:bold;
border:none;
border-radius:25px;
display:none;
}

/* MENU */
.menu{
background:rgba(0,0,0,0.6);
padding:15px;
backdrop-filter:blur(5px);
}

.menu button,
.famosos button,
.gerarBtn{
background:linear-gradient(135deg,#a020f0,#000);
color:white;
padding:12px 18px;
margin:10px;
border:none;
border-radius:25px;
font-weight:bold;
box-shadow:0 0 15px #a020f0;
transition:0.3s;
cursor:pointer;
}

.menu button:hover,
.famosos button:hover,
.gerarBtn:hover{
transform:scale(1.1);
box-shadow:0 0 25px #ff00ff;
}

.section{display:none;padding:20px;}

.card{
background:rgba(0,0,0,0.6);
padding:20px;
border-radius:20px;
margin:20px;
backdrop-filter:blur(10px);
}

.ranking-item{
padding:10px;
margin:8px;
background:#111;
border-radius:15px;
box-shadow:0 0 10px #a020f0;
}

input{
padding:10px;
border-radius:10px;
border:none;
width:80%;
}

.barra{
width:100%;
height:20px;
background:#222;
border-radius:10px;
margin-top:10px;
}

.barra-interna{
height:100%;
border-radius:10px;
background:linear-gradient(90deg,#00ff88,#a020f0);
}
</style>
</head>

<body>

<div id="loadingScreen">
<h2>👻 Ativando Fantasma...</h2>
<div class="loading-bar">
<div class="loading-fill" id="loadingFill"></div>
</div>
<button id="ativarBtn" onclick="ativar()">ATIVAR 👻</button>
</div>

<div id="app" style="display:none;">

<h1>👻 FANTASMA SENSI 5.0 👻</h1>

<div class="menu">
<button onclick="mostrar('aleatoria')">ALEATÓRIA</button>
<button onclick="mostrar('famosos')">FAMOSOS</button>
<button onclick="mostrar('ranking')">RANKING</button>
<button onclick="mostrar('seucelular')">SEU CELULAR</button>
</div>

<!-- RANKING -->
<div id="ranking" class="section">
<h2>🏆 Ranking Oficial</h2>
<div class="card">
<div class="ranking-item top1">🥇 Fantasma FF 👻🔥</div>
<div class="ranking-item">🥈 Ldzinn</div>
<div class="ranking-item">🥉 Yelow</div>
<div class="ranking-item">4️⃣ Phzin</div>
<div class="ranking-item">5️⃣ BlackN444</div>
<div class="ranking-item">6️⃣ Bak</div>
<div class="ranking-item">7️⃣ Two9</div>
<div class="ranking-item">8️⃣ Nobru</div>
<div class="ranking-item">9️⃣ Marechal</div>
</div>
</div>

</div>

<script>

let p=0;
let load=setInterval(()=>{
p++;
document.getElementById("loadingFill").style.width=p+"%";
if(p>=100){
clearInterval(load);
document.getElementById("ativarBtn").style.display="block";
}
},20);

function ativar(){
document.getElementById("loadingScreen").style.display="none";
document.getElementById("app").style.display="block";
}

function mostrar(secao){
document.querySelectorAll(".section").forEach(s=>s.style.display="none");
document.getElementById(secao).style.display="block";
}

</script>

</body>
</html>
