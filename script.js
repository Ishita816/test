let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

/* LOGIN */
function login(){
  const u = username.value.trim();
  const p = password.value.trim();

  if(u === "admin" && p === "admin"){
    currentUser = { name:"Admin", admin:true };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    location.href = "dashboard.html";
    return;
  }

  const found = users.find(x => x.email === u && x.password === p);
  if(found){
    currentUser = found;
    localStorage.setItem("currentUser", JSON.stringify(found));
    location.href = "dashboard.html";
  } else {
    alert("Invalid Credentials");
  }
}

/* DASHBOARD LOAD */
function showDashboard(){
  if(!currentUser){
    location.href="index.html";
    return;
  }

  userTitle.innerText = currentUser.admin ? "Admin" : currentUser.name;

  if(currentUser.admin){
    adminPanel.style.display="block";
    userPanel.style.display="none";
    populateTable();
  } else {
    adminPanel.style.display="none";
    userPanel.style.display="block";
    populateSingleUserTable();
  }
}

/* ADMIN ADD USER */
function adminAddUser() {
    const name = adminName.value.trim();
    const email = adminEmail.value.trim();
    const mobile = adminMobile.value.trim();
    const salary = adminSalary.value.trim();
    const hr = adminHR.value;
    const performance = "Average";

    if(!name || !email){
        alert("Name and Email are required!");
        return;
    }

    if(users.some(u => u.email === email)){
        alert("User with this email already exists!");
        return;
    }

    const newUser = {name,email,mobile,salary,hr,performance,password:"1234",admin:false,img:""};
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("User Added Successfully!");

    // CLEAR INPUTS
    adminName.value = "";
    adminEmail.value = "";
    adminMobile.value = "";
    adminSalary.value = "";
    adminHR.value = "";

    populateTable();
}

/* POPULATE TABLES */
function populateTable(){
    let tbody = usersTable.querySelector("tbody");
    tbody.innerHTML = "";
    users.forEach((u,i)=>{
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${i+1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.mobile}</td>
            <td>${u.salary}</td>
            <td>${u.hr}</td>
            <td>${u.performance}</td>
            <td><button onclick="viewProfile(${i})">View</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function populateSingleUserTable(){
  let tbody = singleUserTable.querySelector("tbody");
  tbody.innerHTML = `
    <tr>
      <td>${currentUser.name}</td>
      <td>${currentUser.email}</td>
      <td>${currentUser.mobile}</td>
      <td>${currentUser.salary}</td>
      <td>${currentUser.hr}</td>
      <td>${currentUser.performance}</td>
      <td><button onclick="viewProfileUser()">View</button></td>
    </tr>
  `;
}

/* PROFILE */
function viewProfile(i){
  let u = users[i];
  profileName.innerText = "Name: " + u.name;
  profileEmail.innerText = "Email: " + u.email;
  profileMobile.innerText = "Mobile: " + u.mobile;
  profileSalary.innerText = "Salary: " + u.salary;
  profileHR.innerText = "HR: " + u.hr;
  profilePerformance.innerText = "Performance: " + u.performance;
  profileView.style.display="block";
}

function viewProfileUser(){
  viewProfile(users.findIndex(u => u.email === currentUser.email));
}

function closeProfile(){ profileView.style.display="none"; }

/* FILTER */
function filterTable(){
  let v = filterInput.value.toLowerCase();
  document.querySelectorAll("#usersTable tbody tr").forEach(r=>{
    r.style.display = r.innerText.toLowerCase().includes(v) ? "" : "none";
  });
}

/* LOGOUT */
function logout(){
  localStorage.removeItem("currentUser");
  location.href="index.html";
}

/* AUTO LOAD */
if(location.pathname.includes("dashboard.html")){
  showDashboard();
}

// Show the update form
function showUpdateForm() {
    updMobile.value = currentUser.mobile || "";
    updSalary.value = currentUser.salary || "";
    updHR.value = currentUser.hr || "";
    updPerformance.value = currentUser.performance || "Average";
    updateForm.style.display = "block";
}

// Update user details
function updateUserDetails() {
    const mobile = updMobile.value.trim();
    const salary = updSalary.value.trim();
    const hr = updHR.value;
    const performance = updPerformance.value;

    // Update currentUser object
    currentUser.mobile = mobile;
    currentUser.salary = salary;
    currentUser.hr = hr;
    currentUser.performance = performance;

    // Update users array
    let index = users.findIndex(u => u.email === currentUser.email);
    if(index !== -1){
        users[index] = currentUser;
    }

    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    localStorage.setItem("users", JSON.stringify(users));

    alert("Details Updated Successfully!");
    updateForm.style.display = "none";
    populateSingleUserTable();
}
