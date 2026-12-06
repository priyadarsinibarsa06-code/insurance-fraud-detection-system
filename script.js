// LOGIN

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password) {
        alert("Login successful!");
        window.location.href = "dashboard.html";
    }
}


// CLAIM ANALYSIS

function analyzeClaim(event) {
    event.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const previousClaims =
        Number(document.getElementById("previousClaims").value);

    let risk = 10;
    let reasons = [];

    // Demo frontend rules

    if (amount > 500000) {
        risk += 35;
        reasons.push("High claim amount detected.");
    }

    if (previousClaims >= 3) {
        risk += 30;
        reasons.push("Multiple previous claims found.");
    }

    if (amount > 800000) {
        risk += 15;
        reasons.push("Very high claim amount.");
    }

    if (previousClaims >= 5) {
        risk += 10;
        reasons.push("High number of previous claims.");
    }

    if (risk > 100) {
        risk = 100;
    }

    localStorage.setItem("riskScore", risk);
    localStorage.setItem("reasons", JSON.stringify(reasons));

    if (risk >= 60) {
        localStorage.setItem("status", "Suspicious");
    } else {
        localStorage.setItem("status", "Verified");
    }

    window.location.href = "result.html";
}


// RESULT PAGE

window.addEventListener("DOMContentLoaded", function () {

    const scoreElement = document.getElementById("riskScore");

    if (!scoreElement) {
        return;
    }

    const risk = Number(localStorage.getItem("riskScore")) || 0;
    const status = localStorage.getItem("status") || "Verified";

    const reasons =
        JSON.parse(localStorage.getItem("reasons")) || [];

    const title = document.getElementById("resultTitle");
    const message = document.getElementById("resultMessage");
    const icon = document.getElementById("resultIcon");
    const reasonList = document.getElementById("reasonList");

    scoreElement.textContent = risk + "%";

    reasonList.innerHTML = "";

    if (reasons.length === 0) {
        reasons.push("No major suspicious indicators detected.");
    }

    reasons.forEach(function (reason) {

        const li = document.createElement("li");
        li.textContent = reason;

        reasonList.appendChild(li);
    });

    if (status === "Suspicious") {

        title.textContent = "Suspicious Claim";
        icon.textContent = "⚠️";

        message.textContent =
            "The claim has been identified as potentially suspicious based on the predefined assessment rules.";

    } else {

        title.textContent = "Claim Appears Verified";
        icon.textContent = "✅";

        message.textContent =
            "No major suspicious indicators were detected in the submitted claim.";
    }
});


// CONTACT FORM

function sendMessage(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    event.target.reset();
}