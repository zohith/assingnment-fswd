(function createInteractiveForm() {
    // 1. Create HTML Structure
    const formHtml = `
        <div id="custom-form-container" style="position:fixed; top:20px; right:20px; z-index:9999; background:white; padding:20px; border-radius:8px; box-shadow:0 4px 15px rgba(0,0,0,0.2); width:300px; font-family: sans-serif;">
            <h3 style="margin-top:0">Register Student</h3>
            <input type="text" id="student-name" placeholder="Full Name" style="width:90%; margin-bottom:10px; padding:8px; border:1px solid #ccc;">
            <input type="number" id="student-age" placeholder="Age (18-99)" style="width:90%; margin-bottom:10px; padding:8px; border:1px solid #ccc;">
            <div id="form-message" style="font-size:12px; margin-bottom:10px; min-height:15px;"></div>
            <button id="submit-btn" style="background:#28a745; color:white; border:none; padding:10px 20px; cursor:pointer; border-radius:4px; width:100%;">Submit</button>
            <button id="close-btn" style="background:none; border:none; color:red; font-size:11px; cursor:pointer; margin-top:10px; width:100%;">Close Form</button>
        </div>
    `;

    // 2. Inject into the Page
    document.body.insertAdjacentHTML('beforeend', formHtml);

    const nameInput = document.getElementById('student-name');
    const ageInput = document.getElementById('student-age');
    const message = document.getElementById('form-message');
    const submitBtn = document.getElementById('submit-btn');

    // 3. Validation Logic
    submitBtn.onclick = () => {
        const name = nameInput.value.trim();
        const age = parseInt(ageInput.value);

        if (name.length < 3) {
            showMsg("Name must be 3+ letters", "red");
        } else if (isNaN(age) || age < 18 || age > 99) {
            showMsg("Age must be between 18 and 99", "red");
        } else {
            showMsg(`Success! Welcome, ${name}.`, "green");
            console.log("Form Data Submitted:", { name, age });
            submitBtn.style.background = "#6c757d";
            submitBtn.disabled = true;
        }
    };

    function showMsg(text, color) {
        message.innerText = text;
        message.style.color = color;
    }

    document.getElementById('close-btn').onclick = () => {
        document.getElementById('custom-form-container').remove();
    };

    console.log("Form injected! Check the top-right of your screen.");
})();
