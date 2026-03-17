const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const toggleBtn = document .getElementById("toggleBtn");

strengthBar.textContent ="";

password.addEventListener("input", () => {
    let val = password.value;
    let strength = 0;
    
    if (val.match(/[a-z]/)) strength++;
    if (val.match(/[A-Z]/)) strength++;
    if (val.match(/[0-9]/)) strength++;
    if (val.match(/[@#$!%&*]/)) strength++;
    if (val.length >= 8) strength++;

    if ( val ===""){
        strengthBar.style.width = "0%";
        strengthBar.style.backgroundColor = "transparent";
        strengthBar.innerText ="Password Strength: "
        return;
    };
    switch (strength) {
        case 1:
            strengthBar.style.width = "20%";
            strengthBar.style.backgroundColor = "red";
            strengthText.innerText = "Password Strength: Very Weak";
            break;
        case 2:
            strengthBar.style.width = "40%";
            strengthBar.style.backgroundColor = "orange";
            strengthText.innerText = "Password Strength: Weak";
            break;
        case 3:
            strengthBar.style.width = "60%";
            strengthBar.style.backgroundColor = "yellow";
            strengthText.innerText = "Password Strength: Medium";
            break;
        case 4:
            strengthBar.style.width = "80%";
            strengthBar.style.backgroundColor = "lightgreen";
            strengthText.innerText = "Password Strength: Strong";
            break;
        case 5:
            strengthBar.style.width = "100%";
            strengthBar.style.backgroundColor = "green";
            strengthText.innerText = "Password Strength: Very Strong";
            break;
    }

});

toggleBtn.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggleBtn.innerText = "Hide";
    } else {
        password.type = "password";
        toggleBtn.innerText = "Show";
    }


});       