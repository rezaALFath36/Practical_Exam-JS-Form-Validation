const registerFrom = document.getElementById('registrationForm');
const resultArea = document.getElementById('result');
const summaryArea = document.getElementById('summary');

registerFrom.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const birthDate = document.getElementById('BirthDate').value;
    const gender = document.querySelector('input[name="Gender"]:checked');
    const religionValue = document.getElementById('Religion').value;
    const infoCheckboxes = document.querySelectorAll('input[name="information"]:checked');
 

    resultArea.innerHTML = "";
    summaryArea.innerHTML = "";

    if (name === "") {
        showError("Full Name must be filled out.");
        return;
    }

    if (birthDate === "") {
        showError("Date of Birth must be filled out.");
        return;
    }

    if (!gender) {
        showError('Please select Gender');
        return;
    }

    if (religionValue === "") {
        showError('Please select a Religion');
        return;
    }

    if (infoCheckboxes.length === 0) {
        showError('Select at least one Information Source');
        return;
    }

    resultArea.innerHTML = "Registration successful!";
    resultArea.className = "success-msg";

    let infoList = "";
    infoCheckboxes.forEach(item => {
        infoList += `<br>- ${item.value}`;
    });

    summaryArea.style.display = "block"; 
    summaryArea.innerHTML = `
        <strong>=== REGISTRATION DATA ===</strong><br>
        Full Name: ${name}<br>
        Date of Birth: ${birthDate}<br>
        Gender: ${gender.value}<br>
        Religion: ${religionValue}<br>
        Information Source: ${infoList}
    `;

});

function showError(message) {
    resultArea.innerHTML = message;
    resultArea.className = "error-msg";
    summaryArea.style.display = "none";
}
registerFrom.addEventListener('reset', function() {
    resultArea.innerHTML = "";
    summaryArea.innerHTML = "";
    summaryArea.style.display = "none";
    summaryArea.style.border = "none";
});