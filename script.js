// ==========================================
// ១. មុខងារប្ដូរ Tab នៅក្នុងទំព័រ Transfer (SCAN QR និង FORM)
// ==========================================
function switchTransferTab(tabId, button) {
    // លុប Class active ពីគ្រប់ Tab Content
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabPanes.forEach(pane => pane.classList.remove('active'));

    // លុប Class active ពីគ្រប់ប៊ូតុង Tab
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // បន្ថែម Class active ទៅកាន់ Tab និងប៊ូតុងដែលបានចុច
    const targetPane = document.getElementById(tabId);
    if (targetPane) targetPane.classList.add('active');
    if (button) button.classList.add('active');
}

// ==========================================
// ២. មុខងារក្តារចុចលេខ Numpad និងគណនាលុយ (ទំព័រ Exchange)
// ==========================================
const EXCHANGE_RATE = 0.78;
let currentInputStr = "1000"; 

function pressNum(num) {
    if (currentInputStr === "0" && (num === "0" || num === "00")) return;
    if (currentInputStr === "0") {
        currentInputStr = num;
    } else {
        currentInputStr += num;
    }
    updateDisplay();
}

function pressDelete() {
    if (currentInputStr.length > 1) {
        currentInputStr = currentInputStr.slice(0, -1);
    } else {
        currentInputStr = "0";
    }
    updateDisplay();
}

function updateDisplay() {
    const usdInput = document.getElementById('amount-usd');
    const gbpInput = document.getElementById('amount-gbp');
    
    if (!usdInput || !gbpInput) return;

    let usdValue = parseFloat(currentInputStr);
    let gbpValue = usdValue * EXCHANGE_RATE;

    usdInput.value = usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    gbpInput.value = gbpValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
// ==========================================
// ៣. មុខងារនៅពេលចុចលើ សេវាកម្មបង់ប្រាក់ (Water, Electricity, Gas...)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    // ចាប់យកប៊ូតុងសេវាកម្មទាំងអស់នៅក្នុង Grid
    const serviceItems = document.querySelectorAll(".service-item");

    serviceItems.forEach(item => {
        item.addEventListener("click", function () {
            // ចាប់យកឈ្មោះសេវាកម្មដែលអ្នកប្រើប្រាស់បានចុច (ឧទាហរណ៍៖ Water, Gas...)
            const serviceName = this.querySelector("span").innerText;
            
            // បង្ហាញផ្ទាំង Alert គ្រោងការណ៍បង់ប្រាក់
            alert("អ្នកបានជ្រើសរើសសេវាកម្មបង់ថ្លៃ៖ " + serviceName + "\nប្រព័ន្ធកំពុងភ្ជាប់ទៅកាន់ភ្នាក់ងារផ្គត់ផ្គង់...");
            
            // 💡 គន្លឹះ៖ បើអ្នកចង់ឱ្យវាលោតទៅទំព័រថ្មីមួយទៀត អាចប្រើកូដខាងក្រោមនេះ (ត្រូវបង្កើត file ឈ្មោះ pay-detail.html មួយសិន)
            // window.location.href = "pay-detail.html?service=" + serviceName;
        });
    });
});