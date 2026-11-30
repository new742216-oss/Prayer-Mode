// PrayerMode application

document.addEventListener("DOMContentLoaded", function () {

    // Welcome message
    console.log("Welcome to PrayerMode!");

    // Current date
    const dateElement = document.getElementById("current-date");

    if (dateElement) {
        dateElement.textContent = new Date().toDateString();
    }

    // Premium membership
    const premiumButton = document.getElementById("premium-button");

    if (premiumButton) {
        premiumButton.addEventListener("click", function () {
            alert("PrayerMode Premium costs ₦18,000 per year. Premium membership will unlock community posting and commenting.");
        });
    }

    // Community rules
    const rulesButton = document.getElementById("rules-button");

    if (rulesButton) {
        rulesButton.addEventListener("click", function () {
            alert(
                "PRAYERMODE COMMUNITY RULES\n\n" +
                "1. Only Muslimin and Muslimat are allowed.\n" +
                "2. No inappropriate pictures or content.\n" +
                "3. Respect every member.\n" +
                "4. No harassment or abusive language.\n" +
                "5. Share beneficial Islamic content.\n" +
                "6. Violations may result in suspension or removal."
            );
        });
    }

});
