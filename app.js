document.addEventListener('DOMContentLoaded', () => {
    const zipCodeInput = document.getElementById('zipCode');
    const cityInput = document.getElementById('city');
    const stateInput = document.getElementById('state');
    const messageDiv = document.getElementById('message');

    const displayMessage = (text, isError = false) => {
        messageDiv.textContent = text;
        messageDiv.className = 'message ' + (isError ? 'error' : '');
        messageDiv.style.display = 'block';
    };

    const clearFields = () => {
        cityInput.value = '';
        stateInput.value = '';
        messageDiv.style.display = 'none';
    };

    const lookupZipCode = (zipCode) => {
        clearFields();

        if (zipCode.length !== 5 || isNaN(zipCode)) {
            return;
        }

        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'zip_data.json', true);

        xhr.onload = function() {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const data = JSON.parse(xhr.responseText);
                    const location = data[zipCode];

                    if (location) {
                        cityInput.value = location.city;
                        stateInput.value = location.state;
                        displayMessage(`Location found for ${zipCode}`);
                    } else {
                        displayMessage(`Zip code ${zipCode} not found.`, true);
                    }
                } catch (e) {
                    displayMessage('Error processing server response.', true);
                    console.error('JSON Parse Error:', e);
                }
            } else {
                displayMessage(`Error: Could not load data. Status: ${xhr.status}`, true);
            }
        };

        xhr.onerror = function() {
            displayMessage('Network error occurred.', true);
        };

        xhr.send();
    };

    let timeout = null;
    zipCodeInput.addEventListener('input', (e) => {
        const zipCode = e.target.value.trim();

        clearTimeout(timeout);
        timeout = setTimeout(() => {
            if (zipCode.length === 5) {
                lookupZipCode(zipCode);
            } else {
                clearFields();
            }
        }, 500);
    });
});
