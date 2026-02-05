let token = "";


function register(){
fetch("http://localhost:5000/register",{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
username: username.value,
password: password.value
})
});
}


function login(){
fetch("http://localhost:5000/login",{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
username: username.value,
password: password.value
})
})
.then(r=>r.json())
.then(d=>{
token = d.token;
loadEmails();
});
}
function loadEmails(){
fetch("http://localhost:5000/emails",{
headers:{ Authorization: token }
})
.then(r=>r.json())
.then(data=>{
const list=document.getElementById('list');
list.innerHTML='';
data.forEach(e=>{
const li=document.createElement('li');
li.textContent=e.email;
list.appendChild(li);
})
});
}