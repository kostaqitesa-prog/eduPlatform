let user = JSON.parse(localStorage.getItem("user")) || null;
let courses = [
  {id:1, title:"JavaScript", price:100},
  {id:2, title:"HTML & CSS", price:80},
  {id:3, title:"React", price:150}
];

let enrolled = JSON.parse(localStorage.getItem("enrolled")) || [];
let isLogin = true;


renderNav();
renderHome();


function renderNav(){
  const nav = document.getElementById("navLinks");
  
  if(!user){
    nav.innerHTML = `
      <button onclick="openAuth(true)">Log In</button>
      <button onclick="openAuth(false)">Sign Up</button>
      <button onclick="renderCatalog()">Browse Courses</button>
    `;
  } else {
    nav.innerHTML = `
      <button onclick="renderCatalog()">Browse Courses</button>
      <button onclick="toggleSidebar()">My Courses</button>
      <button onclick="openProfile()">Profile</button>
    `;
  }
}


function renderHome(){
  document.getElementById("app").innerHTML = `
    <h1>Featured Courses</h1>
    ${courses.map(c=>`<div class="course">${c.title}</div>`).join("")}
  `;
}


function renderCatalog(){
  document.getElementById("app").innerHTML = `
    <h1>Courses</h1>
    ${courses.map(c=>`
      <div class="course">
        <h3>${c.title}</h3>
        <p>$${c.price}</p>
        <button onclick="viewCourse(${c.id})">View</button>
      </div>
    `).join("")}
  `;
}


function viewCourse(id){
  const c = courses.find(x=>x.id===id);
  document.getElementById("app").innerHTML = `
    <h1>${c.title}</h1>
    <p>Price: $${c.price}</p>
    <button onclick="enroll(${c.id})">Enroll</button>
  `;
}


function enroll(id){
  if(!user) return alert("Login required");
  
  if(!user.phone){
    openProfile();
    return;
  }

  enrolled.push(id);
  localStorage.setItem("enrolled", JSON.stringify(enrolled));
  alert("Enrolled!");
}

function toggleSidebar(){
  const sb = document.getElementById("sidebar");
  sb.classList.toggle("hidden");

  const list = document.getElementById("enrolledList");
  list.innerHTML = enrolled.map(id=>{
    const c = courses.find(x=>x.id===id);
    return `<li>${c.title}</li>`;
  }).join("");
}

function openAuth(login){
  isLogin = login;
  document.getElementById("authModal").classList.remove("hidden");
}

function toggleAuth(){
  isLogin = !isLogin;
  document.getElementById("modalTitle").innerText = isLogin ? "Login":"Sign Up";
}

function handleAuth(){
  user = {
    email: document.getElementById("email").value
  };
  localStorage.setItem("user", JSON.stringify(user));
  document.getElementById("authModal").classList.add("hidden");
  renderNav();
}


function openProfile(){
  document.getElementById("profileModal").classList.remove("hidden");
}

function saveProfile(){
  user.phone = document.getElementById("phone").value;
  user.age = document.getElementById("age").value;
  user.avatar = document.getElementById("avatar").value;
  localStorage.setItem("user", JSON.stringify(user));
  document.getElementById("profileModal").classList.add("hidden");
}


function goHome(){
  renderHome();
}