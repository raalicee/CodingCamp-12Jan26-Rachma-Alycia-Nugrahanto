window.onload = function() {
    let userName = prompt("Siapa nama Anda?", "Alice");
    
    if (userName === null || userName.trim() === "") {
        userName = "Visitor";
    }
    
    document.getElementById("welcome-title").innerText = "Hi " + userName + ", Welcome To Website";
};

// Form Validation & Display Value
const form = document.getElementById('contactForm');
const dataOutput = document.getElementById('data-output');
const currentTime = document.getElementById('current-time');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById('message').value;

    const now = new Date();
    currentTime.innerText = "Current time : " + now.toString();

    dataOutput.innerHTML = `
        <p><strong>Nama :</strong> ${name}</p>
        <p><strong>Tanggal Lahir :</strong> ${birthdate}</p>
        <p><strong>Jenis Kelamin :</strong> ${gender}</p>
        <p><strong>Pesan :</strong> ${message}</p>
    `;

    if (window.innerWidth < 768) {
        document.getElementById('result-display').scrollIntoView({ behavior: 'smooth' });
    }
});