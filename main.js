function adminLogin() {
  const name = document.getElementById("adminName").value;
  const pass = document.getElementById("adminPass").value;

  if (name === "YOUSEF" && pass === "852008") {
    window.location.href = "dashboard.html";
  } else {
    alert("اسم أو كلمة مرور غير صحيحة");
  }
}