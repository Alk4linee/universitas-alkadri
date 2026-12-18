const demoAccounts=[
 {username:"admin",password:"admin123",name:"Administrator",role:"admin",identity:"ADMIN-001",unit:"Biro Administrasi"},
 {username:"2024001",password:"mhs123",name:"Mohammed Alkadri",role:"student",identity:"2024001",unit:"Sistem Informasi"}
];
const loginForm=document.getElementById("loginForm");
document.getElementById("togglePassword").addEventListener("click",()=>{
 const p=document.getElementById("password");p.type=p.type==="password"?"text":"password";
});
loginForm.addEventListener("submit",e=>{
 e.preventDefault();
 const username=document.getElementById("username").value.trim();
 const password=document.getElementById("password").value;
 const user=demoAccounts.find(a=>a.username===username&&a.password===password);
 if(!user){document.getElementById("loginMessage").textContent="Username atau password tidak sesuai.";return;}
 const session={username:user.username,role:user.role};
 if(document.getElementById("rememberMe").checked)localStorage.setItem("alkadri_session",JSON.stringify(session));
 else sessionStorage.setItem("alkadri_session",JSON.stringify(session));
 location.href=user.role==="admin"?"dashboard.html":"dashboard.html";
});
const existing=localStorage.getItem("alkadri_session")||sessionStorage.getItem("alkadri_session");
if(existing){try{JSON.parse(existing);location.replace("dashboard.html")}catch(e){}}
