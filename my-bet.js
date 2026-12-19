// =========================
// WAGERIVO MY BETS
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const tabs = document.querySelectorAll(".bet-tab");
    const contents = document.querySelectorAll(".bet-content");

    tabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            // Remove active tab
            tabs.forEach(function (item) {
                item.classList.remove("active");
            });

            // Activate selected tab
            tab.classList.add("active");

            // Hide all content
            contents.forEach(function (content) {
                content.classList.remove("active");
            });

            // Show selected content
            const selectedContent = document.getElementById(
                tab.dataset.tab
            );

            if (selectedContent) {
                selectedContent.classList.add("active");
            }

        });

    });

});