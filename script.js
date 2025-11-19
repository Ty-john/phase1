document.addEventListener("DOMContentLoaded", () => {

    // --- FUN POPUP ---
    alert("Welcome to Jireh's Birthday Page! 🎉");

    // --- RANDOM AGE TEXT ---
    const ages = [
        "20 years old",
        "Still young 😎",
        "Level 20 Human",
        "20... but legendary",
        "Forever 18"
    ];
    document.getElementById("age").innerText =
        ages[Math.floor(Math.random() * ages.length)];

    // --- RANDOM BIRTH LINE ---
    const birthLines = [
        "Born yesterday 🎂",
        "Born awesome 👍",
        "Born ready 😤",
        "Born to vibe 😎"
    ];
    document.getElementById("date").innerText =
        birthLines[Math.floor(Math.random() * birthLines.length)];

});
