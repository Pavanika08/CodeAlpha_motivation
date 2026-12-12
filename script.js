
// ========================================
// QUOTEBLOOM - COMPLETE JAVASCRIPT
// ========================================

// QUOTE COLLECTION
const quotes = [
    {id:1,text:"Believe in the beauty of your dreams and take one small step towards them every day.",author:"QuoteBloom Studio",category:"Motivation"},
    {id:2,text:"Your journey does not need to look like anyone else's.",author:"QuoteBloom Studio",category:"Motivation"},
    {id:3,text:"Small progress is still progress. Keep going.",author:"QuoteBloom Studio",category:"Success"},
    {id:4,text:"Happiness grows when you learn to appreciate little things.",author:"QuoteBloom Studio",category:"Happiness"},
    {id:5,text:"A grateful heart can find sunshine even on cloudy days.",author:"QuoteBloom Studio",category:"Happiness"},
    {id:6,text:"Love is found in the little things we do for each other.",author:"QuoteBloom Studio",category:"Love"},
    {id:7,text:"The best relationships grow with kindness, patience and understanding.",author:"QuoteBloom Studio",category:"Love"},
    {id:8,text:"A true friend makes ordinary moments feel special.",author:"QuoteBloom Studio",category:"Friendship"},
    {id:9,text:"Friendship is a beautiful reminder that we are never alone.",author:"QuoteBloom Studio",category:"Friendship"},
    {id:10,text:"Success begins when you decide not to give up.",author:"QuoteBloom Studio",category:"Success"},
    {id:11,text:"Every achievement begins with the courage to try.",author:"QuoteBloom Studio",category:"Success"},
    {id:12,text:"Study with purpose today and give your future more possibilities.",author:"QuoteBloom Studio",category:"Study"},
    {id:13,text:"Your effort today is an investment in tomorrow.",author:"QuoteBloom Studio",category:"Study"},
    {id:14,text:"It is okay to have difficult days. Give yourself time.",author:"QuoteBloom Studio",category:"Sad"},
    {id:15,text:"Even the longest night makes room for a new morning.",author:"QuoteBloom Studio",category:"Sad"},
    {id:16,text:"Be proud of how far you have come, even if the road is not over.",author:"QuoteBloom Studio",category:"Motivation"},
    {id:17,text:"Choose kindness, even when nobody is watching.",author:"QuoteBloom Studio",category:"Happiness"},
    {id:18,text:"A little patience can make a big difference.",author:"QuoteBloom Studio",category:"Success"},
    {id:19,text:"The people who support your growth are gifts worth appreciating.",author:"QuoteBloom Studio",category:"Friendship"},
    {id:20,text:"Let your dreams be bigger than your fears.",author:"QuoteBloom Studio",category:"Motivation"},
    {id:21,text:"Every new day gives you another chance to begin.",author:"QuoteBloom Studio",category:"Happiness"},
    {id:22,text:"Love becomes meaningful when it is shown through actions.",author:"QuoteBloom Studio",category:"Love"},
    {id:23,text:"Learning is a journey, not a race.",author:"QuoteBloom Studio",category:"Study"},
    {id:24,text:"Your mistakes are lessons, not the end of your story.",author:"QuoteBloom Studio",category:"Success"},
    {id:25,text:"Give yourself the same kindness you give to others.",author:"QuoteBloom Studio",category:"Happiness"},
    {id:26,text:"A genuine smile can make someone's day brighter.",author:"QuoteBloom Studio",category:"Friendship"},
    {id:27,text:"Keep learning, keep growing and keep believing.",author:"QuoteBloom Studio",category:"Study"},
    {id:28,text:"You do not have to be perfect to make progress.",author:"QuoteBloom Studio",category:"Motivation"}
];

// ========================================
// LOCAL STORAGE
// ========================================

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

let favorites = readStorage("quoteBloomFavorites", []);
let recentlyViewed = readStorage("quoteBloomRecentlyViewed", []);

let profile = readStorage("quoteBloomProfile", {
    name: "Quote Lover",
    bio: "Collecting little moments of inspiration."
});

let currentShareQuote = null;
let currentDailyQuote = null;

// ========================================
// HELPER FUNCTIONS
// ========================================

function findQuote(id) {
    return quotes.find(q => q.id === Number(id));
}

function isFavorite(id) {
    return favorites.includes(Number(id));
}

function saveFavorites() {
    localStorage.setItem(
        "quoteBloomFavorites",
        JSON.stringify(favorites)
    );
}

function saveRecentlyViewed() {
    localStorage.setItem(
        "quoteBloomRecentlyViewed",
        JSON.stringify(recentlyViewed)
    );
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function addRecentlyViewed(id) {
    id = Number(id);

    recentlyViewed = [
        id,
        ...recentlyViewed.filter(item => item !== id)
    ].slice(0, 8);

    saveRecentlyViewed();
    updateProfile();
}

// ========================================
// QUOTE CARDS
// ========================================

function createQuoteCard(quote) {
    const liked = isFavorite(quote.id);

    return `
        <article class="quote-card">

            <span class="quote-category">
                ${escapeHTML(quote.category)}
            </span>

            <p>“${escapeHTML(quote.text)}”</p>

            <span class="quote-author">
                — ${escapeHTML(quote.author)}
            </span>

            <div class="card-actions">

                <button class="favorite-btn ${liked ? "liked" : ""}"
                    data-id="${quote.id}">
                    <i class="${liked ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    ${liked ? "Saved" : "Save"}
                </button>

                <button class="copy-btn" data-id="${quote.id}">
                    <i class="fa-regular fa-copy"></i> Copy
                </button>

                <button class="share-card-btn" data-id="${quote.id}">
                    <i class="fa-solid fa-share-nodes"></i> Share
                </button>

            </div>
        </article>
    `;
}

function renderQuotes(container, list) {
    if (!container) return;

    if (!list.length) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No quotes found 🌷</h3>
                <p>Try another search or explore a different category.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(createQuoteCard).join("");
}

// ========================================
// FAVOURITES
// ========================================

function toggleFavorite(id) {
    id = Number(id);

    if (isFavorite(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Removed from favourites");
    } else {
        favorites.push(id);
        addRecentlyViewed(id);
        showToast("Added to favourites ♡");
    }

    saveFavorites();
    refreshAll();
}

function updateFavorites() {
    const grid = document.getElementById("favoritesGrid");

    renderQuotes(
        grid,
        favorites.map(findQuote).filter(Boolean)
    );
}

// ========================================
// DAILY QUOTE
// ========================================

function getDailyQuote() {
    const start = new Date(new Date().getFullYear(), 0, 0);

    const day = Math.floor(
        (new Date() - start) / 86400000
    );

    return quotes[day % quotes.length];
}

function loadDailyQuote() {
    currentDailyQuote = getDailyQuote();

    document.getElementById("dailyQuoteText").textContent =
        `“${currentDailyQuote.text}”`;

    document.getElementById("dailyQuoteAuthor").textContent =
        `— ${currentDailyQuote.author}`;

    updateDailyFavoriteButton();
}

function updateDailyFavoriteButton() {
    if (!currentDailyQuote) return;

    const button = document.getElementById("dailyFavourite");
    const liked = isFavorite(currentDailyQuote.id);

    button.classList.toggle("liked", liked);

    button.innerHTML = liked
        ? '<i class="fa-solid fa-heart"></i>'
        : '<i class="fa-regular fa-heart"></i>';
}

// ========================================
// RANDOM QUOTE
// ========================================

function showRandomQuote() {
    const quote = quotes[
        Math.floor(Math.random() * quotes.length)
    ];

    addRecentlyViewed(quote.id);

    document.getElementById("randomQuoteContainer").innerHTML =
        createQuoteCard(quote);
}

// ========================================
// IMPROVED SEARCH FUNCTION
// ========================================

function normalizeSearch(value) {
    return value
        .toLowerCase()
        .replace(/[“”‘’"']/g, "")
        .replace(/[—–]/g, " ")
        .replace(/shared\s+from\s+quotebloom/gi, " ")
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function searchQuotes(value) {
    const search = normalizeSearch(value);

    if (!search) return quotes;

    const words = search.split(" ");

    return quotes.filter(quote => {

        const content = normalizeSearch(
            quote.text + " " +
            quote.author + " " +
            quote.category
        );

        return words.every(word => content.includes(word));
    });
}

// ========================================
// SEARCH SUGGESTIONS
// ========================================

function showSuggestions(input, box) {
    const search = normalizeSearch(input.value);

    if (!search) {
        box.hidden = true;
        return;
    }

    const suggestions = [];

    // Author suggestions
    [...new Set(quotes.map(q => q.author))].forEach(author => {
        if (normalizeSearch(author).includes(search)) {
            suggestions.push({
                label: "Author: " + author,
                value: author
            });
        }
    });

    // Category suggestions
    [...new Set(quotes.map(q => q.category))].forEach(category => {
        if (normalizeSearch(category).includes(search)) {
            suggestions.push({
                label: "Category: " + category,
                value: category
            });
        }
    });

    // Quote suggestions
    quotes.forEach(quote => {
        if (normalizeSearch(quote.text).includes(search)) {
            suggestions.push({
                label: quote.text,
                value: quote.text
            });
        }
    });

    const unique = suggestions.slice(0, 7);

    if (!unique.length) {
        box.hidden = true;
        return;
    }

    box.innerHTML = unique.map(item => `
        <button class="suggestion-item"
            data-search-value="${encodeURIComponent(item.value)}">
            ${escapeHTML(item.label)}
        </button>
    `).join("");

    box.hidden = false;
}

function setupSearch(inputId, suggestionsId, resultId) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(suggestionsId);
    const results = document.getElementById(resultId);

    input.addEventListener("input", () => {
        showSuggestions(input, box);

        renderQuotes(
            results,
            searchQuotes(input.value)
        );

        if (inputId === "searchInput") {
            document.getElementById("resultsLabel").textContent =
                input.value ? "Search results" : "All quotes";
        }
    });

    box.addEventListener("click", event => {
        const button = event.target.closest(".suggestion-item");

        if (!button) return;

        input.value = decodeURIComponent(
            button.dataset.searchValue
        );

        box.hidden = true;

        renderQuotes(
            results,
            searchQuotes(input.value)
        );

        if (inputId === "searchInput") {
            document.getElementById("resultsLabel").textContent =
                "Search results";
        }
    });

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            box.hidden = true;

            renderQuotes(
                results,
                searchQuotes(input.value)
            );
        }
    });

    input.addEventListener("blur", () => {
        setTimeout(() => {
            box.hidden = true;
        }, 150);
    });
}

// ========================================
// CATEGORY SEARCH
// ========================================

function showCategory(category) {
    showPage("home");

    const input = document.getElementById("searchInput");

    input.value = category;

    document.getElementById("resultsLabel").textContent =
        category + " Quotes";

    renderQuotes(
        document.getElementById("quotesGrid"),
        searchQuotes(category)
    );

    document.getElementById("allQuotesSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ========================================
// SHARE OPTIONS
// ========================================

function openShareModal(id) {
    const quote = findQuote(id);

    if (!quote) return;

    currentShareQuote = quote;

    addRecentlyViewed(quote.id);

    document.getElementById("sharePreview").textContent =
        `“${quote.text}” — ${quote.author}`;

    document.getElementById("shareModal").hidden = false;
}

function getShareText() {
    if (!currentShareQuote) return "";

    return `“${currentShareQuote.text}”

— ${currentShareQuote.author}

Shared from QuoteBloom`;
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast("Quote copied successfully!");
    } catch (error) {
        const temp = document.createElement("textarea");

        temp.value = text;
        document.body.appendChild(temp);
        temp.select();

        try {
            document.execCommand("copy");
            showToast("Quote copied!");
        } catch (e) {
            showToast("Please copy the quote manually.");
        }

        temp.remove();
    }
}

function shareOnWhatsApp() {
    const text = getShareText();

    if (!text) return;

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
    );
}

async function shareOnInstagram() {
    const text = getShareText();

    if (!text) return;

    window.open(
        "https://www.instagram.com/",
        "_blank",
        "noopener,noreferrer"
    );

    await copyText(text);

    showToast("Copied! Paste your quote on Instagram.");
}

async function shareWithOtherApps() {
    const text = getShareText();

    if (!text) return;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "QuoteBloom",
                text: text
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                showToast("Sharing could not be opened.");
            }
        }
    } else {
        await copyText(text);
    }
}

// ========================================
// PROFILE
// ========================================

function updateProfile() {
    document.getElementById("profileDisplayName").textContent =
        profile.name || "Quote Lover";

    document.getElementById("profileDisplayBio").textContent =
        profile.bio || "Collecting little moments of inspiration.";

    document.getElementById("profileAvatar").textContent =
        (profile.name || "Q").trim().charAt(0).toUpperCase();

    document.getElementById("favoriteCount").textContent =
        favorites.length;

    document.getElementById("viewedCount").textContent =
        recentlyViewed.length;

    renderQuotes(
        document.getElementById("recentGrid"),
        recentlyViewed.map(findQuote).filter(Boolean)
    );
}

function openProfileEditor() {
    document.getElementById("profileNameInput").value =
        profile.name || "";

    document.getElementById("profileBioInput").value =
        profile.bio || "";

    document.getElementById("profileModal").hidden = false;
}

function saveProfile() {
    const name = document.getElementById("profileNameInput").value.trim();

    const bio = document.getElementById("profileBioInput").value.trim();

    if (!name) {
        showToast("Please enter your name.");
        return;
    }

    profile = { name, bio };

    localStorage.setItem(
        "quoteBloomProfile",
        JSON.stringify(profile)
    );

    updateProfile();

    document.getElementById("profileModal").hidden = true;

    showToast("Profile updated successfully!");
}

// ========================================
// NAVIGATION
// ========================================

function showPage(pageName) {
    const pages = {
        home: "homePage",
        search: "searchPage",
        favorites: "favoritesPage",
        profile: "profilePage"
    };

    Object.entries(pages).forEach(([key, id]) => {
        document.getElementById(id).classList.toggle(
            "active",
            key === pageName
        );
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    if (pageName === "favorites") updateFavorites();

    if (pageName === "profile") updateProfile();

    if (pageName === "search") {
        const input = document.getElementById("pageSearchInput");

        renderQuotes(
            document.getElementById("searchResults"),
            searchQuotes(input.value)
        );
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ========================================
// REFRESH ALL SECTIONS
// ========================================

function refreshAll() {
    renderQuotes(
        document.getElementById("quotesGrid"),
        searchQuotes(document.getElementById("searchInput").value)
    );

    renderQuotes(
        document.getElementById("searchResults"),
        searchQuotes(document.getElementById("pageSearchInput").value)
    );

    updateFavorites();
    updateProfile();
    updateDailyFavoriteButton();

    // Refresh random quote buttons and cards
    const randomContainer = document.getElementById("randomQuoteContainer");
    const randomId = randomContainer.querySelector(".favorite-btn")?.dataset.id;

    if (randomId) {
        const randomQuote = findQuote(randomId);
        if (randomQuote) {
            randomContainer.innerHTML = createQuoteCard(randomQuote);
        }
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Welcome button
document.getElementById("startButton").addEventListener("click", () => {
    document.getElementById("welcomeScreen").hidden = true;
    document.getElementById("app").hidden = false;
});

// Explore button
document.getElementById("exploreButton").addEventListener("click", () => {
    document.getElementById("allQuotesSection").scrollIntoView({
        behavior: "smooth"
    });
});

// Bottom navigation
document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

// Logo navigation
document.querySelectorAll(".brand").forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        showPage("home");
    });
});

// Category buttons
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        showCategory(button.dataset.category);
    });
});

// Random quote button
document.getElementById("newRandomQuote").addEventListener("click", showRandomQuote);

// Daily quote favourite
document.getElementById("dailyFavourite").addEventListener("click", () => {
    toggleFavorite(currentDailyQuote.id);
});

// Daily quote share
document.getElementById("dailyShare").addEventListener("click", () => {
    openShareModal(currentDailyQuote.id);
});

// Daily quote copy
document.getElementById("dailyCopy").addEventListener("click", () => {
    addRecentlyViewed(currentDailyQuote.id);

    copyText(
        `“${currentDailyQuote.text}”

— ${currentDailyQuote.author}

Shared from QuoteBloom`
    );
});

// Profile buttons
document.getElementById("editProfileButton").addEventListener("click", openProfileEditor);

document.getElementById("saveProfileButton").addEventListener("click", saveProfile);

// Close profile modal
document.getElementById("closeProfileModal").addEventListener("click", () => {
    document.getElementById("profileModal").hidden = true;
});

// Close share modal
document.getElementById("closeShareModal").addEventListener("click", () => {
    document.getElementById("shareModal").hidden = true;
});

// Share buttons
document.getElementById("whatsappShare").addEventListener("click", shareOnWhatsApp);
document.getElementById("instagramShare").addEventListener("click", shareOnInstagram);
document.getElementById("otherShare").addEventListener("click", shareWithOtherApps);

document.getElementById("copyShare").addEventListener("click", () => {
    copyText(getShareText());
});

// Clear search
document.getElementById("clearSearch").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";

    document.getElementById("suggestions").hidden = true;

    document.getElementById("resultsLabel").textContent = "All quotes";

    renderQuotes(
        document.getElementById("quotesGrid"),
        quotes
    );
});

// Clear search page
document.getElementById("clearPageSearch").addEventListener("click", () => {
    document.getElementById("pageSearchInput").value = "";

    document.getElementById("pageSuggestions").hidden = true;

    document.getElementById("searchResults").innerHTML = "";
});

// ========================================
// QUOTE CARD BUTTON ACTIONS
// ========================================

document.addEventListener("click", event => {

    const favoriteButton = event.target.closest(".favorite-btn");

    if (favoriteButton) {
        toggleFavorite(favoriteButton.dataset.id);
        return;
    }

    const shareButton = event.target.closest(".share-card-btn");

    if (shareButton) {
        openShareModal(shareButton.dataset.id);
        return;
    }

    const copyButton = event.target.closest(".copy-btn");

    if (copyButton) {
        const quote = findQuote(copyButton.dataset.id);

        if (quote) {
            addRecentlyViewed(quote.id);

            copyText(
                `“${quote.text}”

— ${quote.author}

Shared from QuoteBloom`
            );
        }
    }
});

// Close modal when clicking outside
document.getElementById("shareModal").addEventListener("click", event => {
    if (event.target.id === "shareModal") {
        event.currentTarget.hidden = true;
    }
});

document.getElementById("profileModal").addEventListener("click", event => {
    if (event.target.id === "profileModal") {
        event.currentTarget.hidden = true;
    }
});

// ========================================
// SEARCH INITIALIZATION
// ========================================

setupSearch("searchInput", "suggestions", "quotesGrid");

setupSearch("pageSearchInput", "pageSuggestions", "searchResults");

// ========================================
// START APPLICATION
// ========================================

function initializeApp() {
    renderQuotes(
        document.getElementById("quotesGrid"),
        quotes
    );

    loadDailyQuote();

    showRandomQuote();

    updateFavorites();

    updateProfile();
}

initializeApp();
