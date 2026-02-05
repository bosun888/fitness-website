const API = "http://localhost:5000";

function pay(amount) {
  fetch(`${API}/pay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount })
  })
    .then(res => res.json())
    .then(data => alert(data.message));
}

function subscribe() {
  const email = document.getElementById("email").value;

  fetch(`${API}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  })
    .then(res => res.json())
    .then(data => alert(data.message));
}

