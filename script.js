
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const cinInput = document.getElementById("cinInput");
const results = document.getElementById("results");
const summary = document.getElementById("summary");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

const states = {
    AN: "Andaman and Nicobar Islands",
    AP: "Andhra Pradesh",
    AR: "Arunachal Pradesh",
    AS: "Assam",
    BR: "Bihar",
    CH: "Chandigarh",
    CG: "Chhattisgarh",
    DD: "Daman and Diu",
    DL: "Delhi",
    DN: "Dadra and Nagar Haveli",
    GA: "Goa",
    GJ: "Gujarat",
    HP: "Himachal Pradesh",
    HR: "Haryana",
    JH: "Jharkhand",
    JK: "Jammu and Kashmir",
    KA: "Karnataka",
    KL: "Kerala",
    LD: "Lakshadweep",
    MH: "Maharashtra",
    ML: "Meghalaya",
    MN: "Manipur",
    MP: "Madhya Pradesh",
    MZ: "Mizoram",
    NL: "Nagaland",
    OD: "Odisha",
    PB: "Punjab",
    PY: "Puducherry",
    RJ: "Rajasthan",
    SK: "Sikkim",
    TN: "Tamil Nadu",
    TR: "Tripura",
    TS: "Telangana",
    UK: "Uttarakhand",
    UP: "Uttar Pradesh",
    WB: "West Bengal"
};

const companyTypes = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company"
};

// Security improvement
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Validation counters
let totalCount = 0;
let validCount = 0;
let invalidCount = 0;

// Check all entered numbers
checkBtn.addEventListener("click", function () {

    results.innerHTML = "";
    summary.innerHTML = "";

    totalCount = 0;
    validCount = 0;
    invalidCount = 0;

    const input = cinInput.value.trim();

    if (input === "") {
        results.innerHTML =
            '<p class="invalid">Please enter a CIN or LLPIN number.</p>';
        return;
    }

    const numbers = input.split(/\r?\n/).filter(line => line.trim() !== "");

    numbers.forEach(number => {

        const value = number.trim().toUpperCase();

        totalCount++;

        if (/^[A-Z]{3}-?\d{4}$/.test(value)) {
            checkLLPIN(value);
        }
        else if (value.length === 21) {
            checkCIN(value);
        }
        else {
            showInvalid(value,
                "Incorrect length or unsupported identification number format.");
        }

    });

    displaySummary();
});

// Check CIN
function checkCIN(cin) {

    if (!/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(cin)) {
        showInvalid(cin, "The CIN does not follow the required 21-character format.");
        return;
    }

    const listingCode = cin[0];
    const industryCode = cin.substring(1, 6);
    const stateCode = cin.substring(6, 8);
    const year = cin.substring(8, 12);
    const typeCode = cin.substring(12, 15);
    const registrationNumber = cin.substring(15, 21);

    if (!states[stateCode]) {
        showInvalid(cin, "Unknown state or union territory code: " + stateCode);
        return;
    }

    const currentYear = new Date().getFullYear();

    if (Number(year) < 1850 || Number(year) > currentYear) {
        showInvalid(cin, "Invalid incorporation year: " + year);
        return;
    }

    validCount++;

    const listingStatus = listingCode === "L"
        ? "Listed"
        : "Unlisted";

    const companyType = companyTypes[typeCode] ||
        "Other / Unrecognized category (" + typeCode + ")";

    const card = document.createElement("div");
    card.className = "result-card valid-card";

    card.innerHTML = `
        <h3>${escapeHTML(cin)}</h3>
        <p class="valid">✓ Valid CIN format</p>
        <p><strong>Entity:</strong> Company</p>
        <p><strong>Listing Status:</strong> ${escapeHTML(listingStatus)}</p>
        <p><strong>State:</strong> ${escapeHTML(states[stateCode])}</p>
        <p><strong>Year of Incorporation:</strong> ${escapeHTML(year)}</p>
        <p><strong>Company Type:</strong> ${escapeHTML(companyType)}</p>
        <p><strong>Industry Code:</strong> ${escapeHTML(industryCode)}</p>
        <p><strong>Registration Number:</strong> ${escapeHTML(registrationNumber)}</p>
        <p><strong>Verification:</strong> Format validation only; official registry verification is required.</p>
    `;

    results.appendChild(card);
}

// Check LLPIN
function checkLLPIN(llpin) {

    const normalized = llpin.replace("-", "");

    if (!/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
        showInvalid(llpin, "Invalid LLPIN format.");
        return;
    }

    validCount++;

    const card = document.createElement("div");
    card.className = "result-card";

    card.innerHTML = `
        <h3>${escapeHTML(llpin)}</h3>
        <p class="valid">✓ Valid LLPIN format</p>
        <p><strong>Entity:</strong> Limited Liability Partnership (LLP)</p>
        <p><strong>Listing Status:</strong> Not applicable</p>
        <p><strong>State:</strong> Not encoded in LLPIN</p>
        <p><strong>Year of Incorporation:</strong> Not encoded in LLPIN</p>
        <p><strong>Verification:</strong> Format validation only; official registry lookup is required.</p>
    `;

    results.appendChild(card);
}

// Display invalid number
function showInvalid(number, reason) {

    invalidCount++;

    const card = document.createElement("div");
    card.className = "result-card invalid-card";

    card.innerHTML = `
        <h3>${escapeHTML(number)}</h3>
        <p class="invalid">✗ Invalid format</p>
        <p><strong>Reason:</strong> ${escapeHTML(reason)}</p>
    `;

    results.appendChild(card);
}

// Display summary
function displaySummary() {

    summary.innerHTML = `
        <div class="summary-card">
            <h2 class="total">${totalCount}</h2>
            <p>Total Numbers</p>
        </div>

        <div class="summary-card">
            <h2 class="valid-count">${validCount}</h2>
            <p>Valid Formats</p>
        </div>

        <div class="summary-card">
            <h2 class="invalid-count">${invalidCount}</h2>
            <p>Invalid Formats</p>
        </div>
    `;
}

// Clear everything
clearBtn.addEventListener("click", function () {

    cinInput.value = "";
    results.innerHTML = "";
    summary.innerHTML = "";

    searchInput.value = "";
    filterSelect.value = "all";

});

// Load sample numbers
sampleBtn.addEventListener("click", function () {

    cinInput.value = "L17110MH1973PLC019786\nAAA-1234";

    results.innerHTML = "";
    summary.innerHTML = "";

    searchInput.value = "";
    filterSelect.value = "all";

});

function filterResults() {

    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;

    const cards = document.querySelectorAll(".result-card");

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();

        const isValid = card.querySelector(".valid") !== null;
        const isInvalid = card.querySelector(".invalid") !== null;

        const matchesSearch = text.includes(searchValue);

        let matchesFilter = true;

        if (filterValue === "valid") {
            matchesFilter = isValid;
        }

        if (filterValue === "invalid") {
            matchesFilter = isInvalid;
        }

        card.style.display =
            matchesSearch && matchesFilter ? "block" : "none";

    });
}

searchInput.addEventListener("input", filterResults);
filterSelect.addEventListener("change", filterResults);

