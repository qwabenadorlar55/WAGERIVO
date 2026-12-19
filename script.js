// ==================================
// WAGERIVO WEBSITE JAVASCRIPT
// ==================================


// 1. WELCOME MESSAGE
window.addEventListener("load", function () {
    console.log("Welcome to WAGERIVO!");

});


// 4. MATCH CARDS
const matchCards = document.querySelectorAll(".match-card");

matchCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const teams = card.querySelectorAll("h3");

        const team1 = teams[0].textContent;
        const team2 = teams[1].textContent;

        alert("You selected: " + team1 + " vs " + team2);

    });

});


// 5. EXPLORE MATCHES BUTTON
const exploreButton = document.querySelector(".hero-btn");

exploreButton.addEventListener("click", function () {

    console.log("Exploring WAGERIVO matches");

});


// 6. FOOTER MESSAGE
console.log("WAGERIVO website loaded successfully!");
const shortcuts = document.querySelectorAll(".shortcut");

const message = document.getElementById("filter-message");

shortcuts.forEach(button => {

    button.addEventListener("click", function () {

        shortcuts.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const filter = this.dataset.filter;

        const messages = {
            today: "Showing today's football matches",
            upcoming: "Showing football matches in the next 3 hours",
            premier: "Showing England Premier League",
            laliga: "Showing Spain La Liga"
        };

        message.textContent = messages[filter];

    });

});
const promoCards = document.querySelectorAll(".promo-card");

const promoDisplay = document.getElementById("promo-display");

const promoContent = {
    lucky: {
        title: "Lucky Numbers",
        description: "Explore the Lucky Numbers game."
    },

    virtuals: {
        title: "Virtuals",
        description: "Explore virtual sports demonstrations."
    },

    cashback: {
        title: "Cashback",
        description: "View promotional cashback information."
    },

    jet: {
        title: "WAGERIVO Jet",
        description: "Explore the WAGERIVO Jet game."
    },

    hero: {
        title: "WAGERIVO Hero",
        description: "Explore the WAGERIVO Hero game."
    }
};

promoCards.forEach(card => {
    card.addEventListener("click", function () {

        promoCards.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const game = promoContent[this.dataset.game];

        promoDisplay.innerHTML = `
            <h3>${game.title}</h3>
            <p>${game.description}</p>
        `;
    });
});
// =========================
// WAGERIVO HEADER JAVASCRIPT
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    // MOBILE MENU
    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            mainNav.classList.toggle("show");

            const isOpen = mainNav.classList.contains("show");

            menuToggle.innerHTML = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }

    // ACTIVE SPORTS NAVIGATION
    const navLinks = document.querySelectorAll(".main-nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

            // Close mobile menu after selection
            if (mainNav && menuToggle) {
                mainNav.classList.remove("show");
                menuToggle.innerHTML = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });

    });

});
// =========================
// FEATURED MATCH
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const odds = document.querySelectorAll(".featured-odd");
    const message = document.getElementById("featuredMessage");
    const clearButton = document.getElementById("clearFeatured");

    odds.forEach(function (odd) {

        odd.addEventListener("click", function () {

            // Remove previous selection
            odds.forEach(function (item) {
                item.classList.remove("selected");
            });

            // Select clicked odd
            odd.classList.add("selected");

            const selection = odd.dataset.selection;
            const price = odd.querySelector("strong").textContent;

            message.textContent =
                selection + " selected @ " + price;

        });

    });

    // Clear selection
    if (clearButton) {
        clearButton.addEventListener("click", function () {

            odds.forEach(function (odd) {
                odd.classList.remove("selected");
            });

            message.textContent =
                "Select an outcome to preview your selection.";

        });
    }

});
// =========================
// LIVE SPORTS JAVASCRIPT
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const liveOdds = document.querySelectorAll(".live-odd");

    const message = document.getElementById(
        "liveSelectionMessage"
    );

    // SELECT LIVE ODDS
    liveOdds.forEach(function (odd) {

        odd.addEventListener("click", function () {

            const match = odd.closest(".live-match");

            // Clear previous selection in this match
            match.querySelectorAll(".live-odd").forEach(function (item) {
                item.classList.remove("selected");
            });

            odd.classList.add("selected");

            const selection = odd.dataset.selection;
            const price = odd.querySelector("strong").textContent;

            message.textContent =
                selection + " selected @ " + price;

        });

    });

    // MORE MARKETS BUTTONS
    const marketButtons = document.querySelectorAll(".market-button");

    marketButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const match = button.closest(".live-match");
            const teams = match.querySelectorAll(".live-team strong");

            const matchName =
                teams[0].textContent + " vs " +
                teams[1].textContent;

            alert(
                "More markets for " + matchName +
                " will be available when the markets are connected."
            );

        });

    });

});
// =========================
// BOTTOM NAVIGATION
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const navItems = document.querySelectorAll(
        ".bottom-nav-item"
    );

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            // Remove active state
            navItems.forEach(function (nav) {
                nav.classList.remove("active");
            });

            // Activate selected navigation
            item.classList.add("active");

        });

    });

});
// =========================
// WAGERIVO SPORTS NAVIGATION
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const menuItems = document.querySelectorAll(
        ".sports-menu-item"
    );

    const message = document.getElementById(
        "sportsMenuMessage"
    );

    menuItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const action = item.dataset.action;

            menuItems.forEach(function (button) {
                button.classList.remove("active");
            });

            item.classList.add("active");

            if (action === "all-sports") {

                document.getElementById("sports")?.scrollIntoView({
                    behavior: "smooth"
                });

            }

            else if (action === "live") {

                document.getElementById("liveSports")?.scrollIntoView({
                    behavior: "smooth"
                });

            }

            else if (action === "games") {

                document.querySelector(".promotions")?.scrollIntoView({
                    behavior: "smooth"
                });

            }

            else if (action === "load-code") {
                message.textContent =
                    "Load Code feature is coming soon.";
            }

            else if (action === "virtuals") {
                message.textContent =
                    "Virtual Sports feature is coming soon.";
            }

            else if (action === "more") {
                message.textContent =
                    "More sports and features will be available here.";
            }

        });

    });

});