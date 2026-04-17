async function login(){
let user=document.getElementById('user').value;
let pass=document.getElementById('pass').value;

let res=await fetch('/login',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({user,pass})
});

let data=await res.json();

if(data.success){
window.location='dashboard.html';
}else{
document.getElementById('error').innerText='Acesso negado';
}
}

async function enviarSugestao(){
let msg=document.getElementById('mensagem').value;

await fetch('/sugestao',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({mensagem:msg})
});

document.getElementById('confirmacao').innerText='Enviado com sucesso';
}
