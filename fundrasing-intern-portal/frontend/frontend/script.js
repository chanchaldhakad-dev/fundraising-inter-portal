fetch("http://localhost:3000/api/intern")
  .then(response => response.json())
  .then(data => {
    document.getElementById("name").textContent = data.name;
    document.getElementById("referralCode").textContent = data.referralCode;
    document.getElementById("donations").textContent = data.donationsRaised;
  });
