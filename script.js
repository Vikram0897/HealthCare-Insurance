const signupBox = document.getElementById("signupBox");
const loginBox = document.getElementById("loginBox");
const dashboardBox = document.getElementById("dashboardBox");
const navbar = document.getElementById("navbar");

// Show login/signup
function showLogin() { signupBox.classList.add("hidden"); loginBox.classList.remove("hidden"); }
function showSignup() { loginBox.classList.add("hidden"); signupBox.classList.remove("hidden"); }

// Signup
function signup() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  if(name && email && password) {
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    localStorage.setItem("purchasedPlans", JSON.stringify([]));
    alert("Signup Successful! Please login.");
    showLogin();
  } else { alert("Please fill all fields!"); }
}

// Login
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let storedEmail = localStorage.getItem("userEmail");
  let storedPassword = localStorage.getItem("userPassword");
  if(email === storedEmail && password === storedPassword) {
    showDashboard();
  } else { alert("Invalid credentials!"); }
}

// Show dashboard
function showDashboard() {
  signupBox.classList.add("hidden");
  loginBox.classList.add("hidden");
  dashboardBox.classList.remove("hidden");
  navbar.classList.remove("hidden");
  loadUserData();
  showSection('dashboard'); // Default section
}

// Logout
function logout() {
  dashboardBox.classList.add("hidden");
  navbar.classList.add("hidden");
  loginBox.classList.remove("hidden");
  alert("Logged out successfully!");
}

// Load user data
function loadUserData() {
  document.getElementById("userName").innerText = localStorage.getItem("userName");
  document.getElementById("profileName").innerText = localStorage.getItem("userName");
  document.getElementById("profileEmail").innerText = localStorage.getItem("userEmail");
  let plans = JSON.parse(localStorage.getItem("purchasedPlans")) || [];
  document.getElementById("purchasedPlans").innerText = plans.length ? plans.join(", ") : "None";
}

// Buy plan
function buyPlan(plan) {
  let plans = JSON.parse(localStorage.getItem("purchasedPlans")) || [];
  if(!plans.includes(plan)) {
    plans.push(plan);
    localStorage.setItem("purchasedPlans", JSON.stringify(plans));
    document.getElementById("purchasedPlans").innerText = plans.join(", ");
    alert("Purchased " + plan + " successfully!");
  } else { alert("You already purchased this plan!"); }
}

// Premium calculator
function calculatePremium() {
  let age = document.getElementById("calcAge").value;
  let coverage = document.getElementById("calcCoverage").value;
  if(age && coverage) {
    let premium = Math.round((coverage/1000)*(age/50)*100);
    document.getElementById("premiumResult").innerText = "Estimated Premium: ₹" + premium + "/month";
  } else { alert("Please enter age and coverage!"); }
}

// Navbar navigation
function showSection(section) {
  document.getElementById("dashboardSection").classList.add("hidden");
  document.getElementById("profileSection").classList.add("hidden");
  document.getElementById("calculatorSection").classList.add("hidden");
  document.getElementById(section + "Section").classList.remove("hidden");
}