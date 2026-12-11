const nav=document.querySelector(".nav");document.querySelector(".menu-toggle").addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const theme=document.getElementById("themeToggle");theme.addEventListener("click",()=>{document.body.classList.toggle("light");theme.textContent=document.body.classList.contains("light")?"☀":"☾";localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("theme")==="light"){document.body.classList.add("light");theme.textContent="☀"}
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),note=document.getElementById("formNote");const subject=encodeURIComponent("Portfolio contact from "+f.get("name"));const body=encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`);window.location.href=`mailto:your@email.com?subject=${subject}&body=${body}`;note.textContent="Opening your email application…";});
