const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const isValidEmail = email => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
};


function setError(element, message) {
    const inputControl = element.parentElement;
    const small = inputControl.querySelector('small');
    small.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

function setSuccess(element) {
    const inputControl = element.parentElement;
    const small = inputControl.querySelector('small');
    small.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
}


function validateInputs() {
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();
    let isFormValid = true;

    if (nameValue === '') {
        setError(nameInput, 'Name is required');
        isFormValid = false;
    } else {
        setSuccess(nameInput);
    }

    if (emailValue === '') {
        setError(emailInput, 'Email is required');
        isFormValid = false;
    } else if (!isValidEmail(emailValue)) {
        setError(emailInput, 'Enter a valid email');
        isFormValid = false;
    } else {
        setSuccess(emailInput);
    }

    if (messageValue === '') {
        setError(messageInput, 'Message is required');
        isFormValid = false;
    } else if (messageValue.length < 10) {
        setError(messageInput, 'Message must be 20 character');
        isFormValid = false;
    } else {
        setSuccess(messageInput);
    }

    return isFormValid;
}

form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateInputs()) {
        alert('Submit Sucessfully!');
        form.reset();
        document.querySelectorAll('.input-control').forEach(ctrl => {
            ctrl.classList.remove('success', 'error');
        });
    }
});