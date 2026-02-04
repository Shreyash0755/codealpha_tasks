
async function login() {
  const emailInput = document.querySelector("input[type=email]");
  const passwordInput = document.querySelector("input[type=password]");

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) {
    alert("Invalid email or password");
    return;
  }

  const data = await res.json();

  if (!data.token || !data.username) {
    alert("Login failed");
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("username", data.username);

  window.location.replace("index.html");
}

async function register() {
  const usernameInput = document.querySelector("input[type=text]");
  const emailInput = document.querySelector("input[type=email]");
  const passwordInput = document.querySelector("input[type=password]");

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  });

  if (!res.ok) {
    alert("User already exists");
    return;
  }

  alert("Registration successful. Please login.");
  window.location.replace("login.html");
}

function logout() {
  localStorage.clear();
  window.location.replace("login.html");
}
