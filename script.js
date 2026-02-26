function scrollToSection() {
  const about = document.getElementById("about");
  if (about) {
    about.scrollIntoView({ behavior: "smooth" });
  }
}

// Contact form submit -> send data to backend
async function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const statusEl = document.getElementById("formStatus");

  if (!name || !email) {
    statusEl.innerText = "Please fill all fields.";
    statusEl.style.color = "red";
    return false; // prevent refresh
  }

  try {
    const res = await fetch("http://localhost:3000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    if (!res.ok) throw new Error("Network error");

    statusEl.innerText = "Message saved to backend ✅";
    statusEl.style.color = "green";

    // Optional: clear form after success
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
  } catch (err) {
    statusEl.innerText = "Backend not reachable ❌. Is the server running?";
    statusEl.style.color = "red";
    console.error(err);
  }

  return false; // prevent page reload
}