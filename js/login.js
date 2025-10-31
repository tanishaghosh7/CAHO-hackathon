// Dummy credentials for testing
const users = {
  doctor: { D001: "pass123" },
  patient: { P001: "hello123" }
};

document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault(); // Prevent page reload

  const role = document.getElementById("role").value;
  const id = document.getElementById("userId").value;
  const password = document.getElementById("password").value;

  if (users[role] && users[role][id] === password) {
    alert(`✅ Login successful! Welcome ${role} ${id}`);
    window.location.href = "home.html";
  } else {
    document.getElementById("errorMsg").textContent = "❌ Invalid credentials!";
  }
});
