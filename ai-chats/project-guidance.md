# Project guidance!

**User:** Anonymous  
**Created:** 12/31/2026 17:33:34  
**Updated:** 1/2/2027 10:20:10  
**Exported:** 1/2/2027 11:20:12  
**Link:** [https://chatgpt.com/c/6b364495-4740-83ec-9065-4ce79ac08ac5](https://chatgpt.com/c/6b364495-4740-83ec-9065-4ce79ac08ac5)  

## Prompt:
12/31/2026, 5:35:17 PM

![image-1798718609971.jpg](https://chatgpt.com/backend-api/estuary/content?id=file_00000000cc609208917261e8fbfc9497&fn=image-1798718609971.webp&cd=attachment&ts=499685&p=fs&cid=1&sig=bd8b122c2642e959e70f7958c2445532f6583101e7ea9112658bc36ca4d4277a&v=0)

![image-1798718620532.jpg](https://chatgpt.com/backend-api/estuary/content?id=file_00000000cf409211806d99b041ec4012&fn=image-1798718620532.webp&cd=attachment&ts=499685&p=fs&cid=1&sig=3eed35b49993880254ed9758e2e9f02ad237cc8bd16c3a4b82a36c1e55f1d7fd&v=0)

![image-1798718634357.jpg](https://chatgpt.com/backend-api/estuary/content?id=file_0000000010209211aae7c2efde65444d&fn=image-1798718634357.webp&cd=attachment&ts=499685&p=fs&cid=1&sig=a7e8f3dad5d283730cdb5a5464d6809f6367140fafde343a200d43e2a6b20b01&v=0)

![image-1798718652154.jpg](https://chatgpt.com/backend-api/estuary/content?id=file_000000003a109211ad907a46aaf635c4&fn=image-1798718652154.webp&cd=attachment&ts=499685&p=fs&cid=1&sig=0dffc41e4c6a9154243b60805d1e4df46a61a3353d15dff6fcfb056c59df60bc&v=0)

Tell me what to do

## Response:
12/31/2026, 5:35:21 PM · gpt-6

> **Planning the assignment**
>
> I’m breaking this into a beginner-friendly checklist: build the CIN/LLPIN checker, research formats and data sources, test edge cases, deploy it free, publish the repository, organize unedited AI chats, and record a short walkthrough before the deadline.
>
> **Planned the assignment**
>
> 
>
> Worked for 5s

Don't worry\! I'll guide you through this FileSure take-home project **from the beginning until submission**, step by step. You don't need to know everything beforehand. We can build it together.

This is a practical project assignment, and completing it properly can help you in the selection process.

# 1\. Understand what you need to build

(Your assignment) **CIN Checker**

You need to create a website where users can enter Indian company CIN numbers and LLPIN numbers and check their details.

[![Company Verification API | MCA Check](https://images.openai.com/static-rsc-4/67A_YMMl8bhRYENu4XzjdynKPi9Tb4PHcDTXENMGMctHeIWMmVq4-moe6CSOcwMWSEv0hp2orxGLl7ci6FoLYFfiYqQiK_yUjjzVz23F2VuNZppu3jcATJUOV-QqCfLq5qUy1WpiGbB8doitOjVXtgphWtrJAnjCZPQVCFy25Iiuodum-yLx1lQ86sYRsOx7?purpose=fullsize)](https://gridlines.io/products/mca-api)

For example, a user enters\:

```text
L17110MH1973PLC019786
AAA-1234
```

Your website should display\:

1. Whether the number is valid or invalid.
2. If invalid, exactly what is wrong.
3. Whether it belongs to a Company or LLP.
4. Whether the company is listed or unlisted.
5. State of registration.
6. Year of incorporation.
7. Company type (Public, Private, One Person Company, Government Company, etc.).

# 2\. What technologies should you use?

For a beginner-friendly project, I recommend\:

| Technology | Purpose |
|--------|--------|
| HTML | Website structure |
| CSS | Website design |
| JavaScript | Validation and logic |
| Git &amp; GitHub | Store and share code |
| Vercel | Host your website free |

You don't need React or complicated backend technologies for the first version.

# 3\. What exactly should you submit?

According to the FileSure instructions, you must submit four things.

**1\. Live website link**

Your website should be publicly accessible without signing in.

---

**2\. GitHub repository**

A public repository containing all your project code.

---

**3\. AI conversations**

Save all your AI conversations related to this project, unedited, as Markdown (.md) files inside an `ai-chats` folder in your GitHub repository.

---

**4\. Project demonstration video**

Record a 5-minute video (10 minutes maximum) explaining and demonstrating your project.

**Important\:** They explicitly say that without the AI conversations and video, the project will not be reviewed. Don't miss these.

# 4\. How we will build the project

We'll complete it in these stages.

1. **Understand CIN and LLPIN formats**
   
   Learn how a 21-character CIN is structured, how LLPIN works, and how to identify invalid inputs.
2. **Create the website**
   
   Design a clean homepage with\:
   
   - CIN/LLPIN input box.
   - Check button.
   - Multiple-number support.
   - Clear and readable results.
3. **Implement JavaScript**
   
   Write the validation logic and extract available information from the identifiers. We'll also handle incorrect, empty and very long inputs.
4. **Add company information**
   
   Research a reliable source for company status and registration details. We'll distinguish information decoded from the CIN from information that requires an actual registry lookup. We shouldn't invent company records.
5. **Make the website professional**
   
   Add responsive design, error messages, loading states and a good mobile layout.
6. **Deploy the project**
   
   Upload the code to GitHub and publish the website using Vercel.
7. **Prepare submission**
   
   Save your AI chats, record your demonstration video and submit all four items through FileSure.

# 5\. Your deadline

(Important deadline)

Your screenshot shows\:

**Saturday, 2 January, 11:59 PM IST.**

You have approximately two days from the screenshot date. So let's avoid wasting time on unnecessary technologies.

# 6\. How FileSure evaluates your project

| Evaluation | Marks |
|--------|--------|
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |
| **Total** | **100** |

They particularly want to understand how you used AI, what decisions you made, what AI got wrong and how you corrected it.

Don't just copy and paste code. Understand the important parts so you can explain them in your video.

# 7\. Let's start building\!

I suggest we use **HTML + CSS + JavaScript** because you can learn and complete this project faster.

**Before we start, tell me these three things.**

**1\. What is your coding knowledge?**

I'm a complete beginner.

I know basic HTML, CSS and JavaScript.

I have already built small projects.

---

**2\. Which code editor do you have?**

Visual Studio Code

Another editor

I haven't installed one.

---

**3\. When will you start?**

Today

Tomorrow

[Let's start building]

I'll teach you each step, explain where to write the code, how to run it, and how to fix errors.

**One important thing\:** We should build a project that you genuinely understand and can demonstrate yourself, rather than just submitting AI-generated code.

## Prompt:
12/31/2026, 5:35:57 PM

Let's start the FileSure CIN Checker project. My coding level: beginner. My editor: vscode. I will start: today. Teach me step by step, including the code and how to run it.

## Response:
12/31/2026, 5:36:00 PM · gpt-6

> **Planning the first build**
>
> I’m starting with a small vanilla HTML/CSS/JavaScript app so the user can run it immediately. I’ll add multiline input, CIN/LLPIN detection, decoding, sample results, and local saving before adding search history and polish.
>
> **Building the starter app**
>
> I’m making the first version runnable without a backend. It will validate CIN/LLPIN structure, decode fields available in each identifier, and clearly mark registry details as unavailable until a verified data source is connected.
>
> **Planned and built the starter app**
>
> 
>
> Worked for 20s

Great\! Let's build your **FileSure CIN Checker** together. I'll assume you are starting from zero, so I'll explain every step in simple English.

We'll use VS Code and build the project in small stages. Don't skip steps, and don't worry if you get errors.

# Step 1: Create your project folder
[![How To Create A Folder Inside A Folder In Visual Studio Code at Elmer Melendez blog](https://images.openai.com/static-rsc-4/XKuGZAKzoGvMGgAxb-6w2tXgXIpVIKUzrWoYiYyMABUfiAdGsYRSHwHeJNO-gvEOrQdBDNo2S9jGmTZgyytdmJGf8FMyrXZnwfqMj5WrkJIC94Tw_wndAVlxoiExSmgf-lI6GfFAVplYFgBArO2eokcnnPdDtzxY9lMtG9CYG0iHCIvaNYmSomT7c2ayGQE7?purpose=fullsize)](https://storage.googleapis.com/ddczuppyoolcoe/how-to-create-a-folder-inside-a-folder-in-visual-studio-code.html)

1. Open **Visual Studio Code** on your laptop.
2. Click **File → Open Folder**\.
3. Create a new folder named\:

`filesure-cin-checker`

4. Select that folder and click Open.
5. In the VS Code Explorer, create these three files\:

**filesure-cin-checker**

`index.html`

`style.css`

`script.js`

**What are these files for?**

| File | Purpose |
|--------|--------|
| index.html | Website structure |
| style.css | Website appearance |
| script.js | CIN/LLPIN checking logic |

# Step 2: Create the website structure

Open `index.html` and paste this code.

```html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FileSure - CIN Checker</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header class="navbar">
        <h2>FileSure</h2>
        <span>Company Intelligence</span>
    </header>

    <main class="container">

        <section class="hero">
            <p class="tag">INDIAN COMPANY VERIFICATION</p>
            <h1>CIN & LLPIN Checker</h1>
            <p>
                Check company identification numbers and understand
                their registration details instantly.
            </p>
        </section>

        <section class="checker">
            <label for="cinInput">Enter CIN or LLPIN numbers</label>

            <textarea
                id="cinInput"
                placeholder="Enter one CIN or LLPIN per line&#10;Example: L17110MH1973PLC019786&#10;AAA-1234"
            ></textarea>

            <p class="hint">
                You can check multiple numbers. Enter each number on a new line.
            </p>

            <div class="buttons">
                <button id="checkBtn">Check Numbers</button>
                <button id="clearBtn" class="clear-btn">Clear</button>
            </div>
        </section>

        <section id="results" class="results" aria-live="polite"></section>

        <footer>
            <p>FileSure CIN Checker | Educational project</p>
            <p>Always verify official company records with MCA.</p>
        </footer>

    </main>

    <script src="script.js"></script>
</body>
</html>
```

**Understand what we did\:**

- `header` creates the FileSure navigation bar.
- `textarea` allows users to enter multiple CIN/LLPIN numbers.
- `button` starts checking the numbers.
- `results` is where JavaScript will display the output.
- `style.css` connects the design.
- `script.js` connects the functionality.

# Step 3: Design the website using CSS

Open `style.css` and paste this code.

```css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f6fb;
    color: #20243a;
    min-height: 100vh;
}

.navbar {
    background: #172554;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar h2 {
    font-size: 25px;
}

.navbar span {
    font-size: 14px;
    color: #cbd5e1;
}

.container {
    width: 90%;
    max-width: 850px;
    margin: 50px auto;
}

.hero {
    text-align: center;
    margin-bottom: 35px;
}

.tag {
    color: #2563eb;
    font-weight: bold;
    font-size: 12px;
    letter-spacing: 2px;
    margin-bottom: 15px;
}

.hero h1 {
    font-size: 36px;
    margin-bottom: 15px;
    color: #172554;
}

.hero p:last-child {
    color: #64748b;
    line-height: 1.6;
}

.checker {
    background: white;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.06);
}

.checker label {
    display: block;
    font-weight: bold;
    margin-bottom: 12px;
}

textarea {
    width: 100%;
    min-height: 140px;
    padding: 15px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 15px;
    resize: vertical;
    outline: none;
    font-family: monospace;
}

textarea:focus {
    border-color: #2563eb;
}

.hint {
    color: #64748b;
    font-size: 13px;
    margin-top: 10px;
}

.buttons {
    display: flex;
    gap: 12px;
    margin-top: 20px;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 13px 25px;
    border-radius: 7px;
    font-size: 15px;
    cursor: pointer;
}

button:hover {
    background: #1d4ed8;
}

.clear-btn {
    background: #e2e8f0;
    color: #334155;
}

.clear-btn:hover {
    background: #cbd5e1;
}

.results {
    margin-top: 25px;
}

.result-card {
    background: white;
    padding: 22px;
    border-radius: 10px;
    margin-bottom: 15px;
    border-left: 5px solid #2563eb;
    box-shadow: 0 3px 15px rgba(0,0,0,0.05);
}

.result-card h3 {
    margin-bottom: 15px;
    overflow-wrap: anywhere;
}

.result-card p {
    margin: 9px 0;
    color: #475569;
    overflow-wrap: anywhere;
}

.valid {
    color: #15803d;
    font-weight: bold;
}

.invalid {
    color: #dc2626;
    font-weight: bold;
}

footer {
    text-align: center;
    margin-top: 45px;
    color: #64748b;
    font-size: 13px;
    line-height: 1.8;
}

@media (max-width: 600px) {
    .container {
        margin: 30px auto;
    }

    .hero h1 {
        font-size: 27px;
    }

    .checker {
        padding: 20px;
    }

    .navbar {
        padding: 18px 5%;
    }

    .navbar span {
        font-size: 11px;
    }

    .buttons button {
        flex: 1;
        padding: 12px 10px;
    }
}
```

**What this CSS does\:** It creates a professional blue-and-white website, styles the input box and buttons, and adjusts the layout for mobile phones.

# Step 4: Add the actual CIN/LLPIN checking logic

This is the most important part of your project.

Before writing the code, understand the difference\:

**CIN\:** A 21-character Corporate Identity Number.

Example\:

`L17110MH1973PLC019786`

Its parts contain information about listing status, industry code, state, incorporation year, company category and registration number.

**LLPIN\:** A Limited Liability Partnership Identification Number.

Example\:

`AAA-1234`

Its format is different from CIN. We should not try to decode CIN information from an LLPIN.

Now open `script.js` and paste this code.

```javascript

const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const cinInput = document.getElementById("cinInput");
const results = document.getElementById("results");

// Indian state and union territory codes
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

// Common company category codes
const companyTypes = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company"
};

// Check all entered numbers
checkBtn.addEventListener("click", function () {

    results.innerHTML = "";

    const input = cinInput.value.trim();

    if (input === "") {
        results.innerHTML =
            '<p class="invalid">Please enter a CIN or LLPIN number.</p>';
        return;
    }

    const numbers = input.split("\n").filter(line => line.trim() !== "");

    numbers.forEach(number => {

        const value = number.trim().toUpperCase();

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

    const listingStatus = listingCode === "L"
        ? "Listed"
        : "Unlisted";

    const companyType = companyTypes[typeCode] ||
        "Other / Unrecognized category (" + typeCode + ")";

    const card = document.createElement("div");

    card.className = "result-card";

    card.innerHTML = `
        <h3>${cin}</h3>

        <p class="valid">✓ Valid CIN format</p>

        <p><strong>Entity:</strong> Company</p>

        <p><strong>Listing Status:</strong> ${listingStatus}</p>

        <p><strong>State:</strong> ${states[stateCode]}</p>

        <p><strong>Year of Incorporation:</strong> ${year}</p>

        <p><strong>Company Type:</strong> ${companyType}</p>

        <p><strong>Industry Code:</strong> ${industryCode}</p>

        <p><strong>Registration Number:</strong> ${registrationNumber}</p>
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

    const card = document.createElement("div");

    card.className = "result-card";

    card.innerHTML = `
        <h3>${llpin}</h3>

        <p class="valid">✓ Valid LLPIN format</p>

        <p><strong>Entity:</strong> Limited Liability Partnership (LLP)</p>

        <p><strong>Listing Status:</strong> Not applicable</p>

        <p><strong>State:</strong> Not encoded in LLPIN</p>

        <p><strong>Year of Incorporation:</strong> Not encoded in LLPIN</p>

        <p><strong>Registration Details:</strong>
        Require official registry lookup.</p>
    `;

    results.appendChild(card);
}

// Display invalid number and its error
function showInvalid(number, reason) {

    const card = document.createElement("div");

    card.className = "result-card";

    card.innerHTML = `
        <h3>${number}</h3>

        <p class="invalid">✗ Invalid format</p>

        <p><strong>Reason:</strong> ${reason}</p>
    `;

    results.appendChild(card);
}

// Clear input and results
clearBtn.addEventListener("click", function () {

    cinInput.value = "";
    results.innerHTML = "";

});
```

## Understand the JavaScript logic

You don't need to memorize everything. Understand these important concepts\:

| JavaScript | What it does |
|--------|--------|
| `getElementById()` | Selects an HTML element |
| `addEventListener()` | Detects button clicks |
| `if / else` | Checks conditions |
| `split("\n")` | Separates multiple numbers |
| `substring()` | Extracts parts of a CIN |
| `innerHTML` | Displays results on the webpage |
| `appendChild()` | Adds result cards |

**Important project limitation\:** This first version checks the identifier's format and decodes information present in a CIN. It does not prove that a company is officially registered, active, or currently listed. Those details need official registry verification. We'll improve this in a later stage rather than showing invented company records.

# Step 5: Run your project
[![WSA | Artikel | Tutorial 1](https://images.openai.com/static-rsc-4/F1lDeJeKxWB1bRLcwyYhrefEoMa5mRlz3B7-SWLbSsgnFIRFAwiPdMV8UV531QsxxJmjLXdZjjCxAq3xy9TNNpgcYDTLoka3K_uqTSBJ6W0dPG6EnW6TYZWI4Oy001xKkVF7UJJF4HF49zxStpDD777Fk_o0ivNoq2OJag6JmQjk7kztm4h4eiFtYfiI_C6d?purpose=fullsize)](https://websoundart.org/articles/20230521-tutorial-1)

1. Open VS Code.
2. Click the Extensions icon on the left.
3. Search for **Live Server**\.
4. Install the Live Server extension.
5. Open `index.html`\.
6. Right-click inside the code editor.
7. Select **Open with Live Server**\.

Your website should open in Chrome.

# Step 6: Test your project

Once the website opens, enter these sample numbers.

**Test 1: Valid CIN**

L17110MH1973PLC019786

(Test)

Expected results\:

- Valid CIN format
- Company
- Listed
- Maharashtra
- 1973
- Public Limited Company
  
  ---
  
  **Test 2: LLPIN**

`AAA-1234`

Expected result: Valid LLPIN format, Limited Liability Partnership.

---

**Test 3: Invalid number**

`12345`

Expected result: Invalid format.

---

**Test 4: Empty input**

Click Check Numbers without entering anything.

Expected result: Please enter a CIN or LLPIN number.

## Step 7: One small security improvement

Before testing, add this helper function to `script.js`\:

```javascript
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
```

Inside the `showInvalid()` function, change\:

```javascript
<h3>${number}</h3>
```

to\:

```javascript
<h3>${escapeHTML(number)}</h3>
```

This prevents unsafe HTML from being inserted when someone enters an invalid value.

---

## Your first task

**Project progress checklist**

of 5 completed

- [ ] Created project folder and three files \(Current selection unavailable.)

- [ ] Added HTML code \(Current selection unavailable.)

- [ ] Added CSS code \(Current selection unavailable.)

- [ ] Added JavaScript code \(Current selection unavailable.)

- [ ] Opened the website using Live Server \(Current selection unavailable.)

[Completed Step 1 - Continue]

**Please do this now\:** Create the files, paste the code and run your website.

Then send me a screenshot of your website.

Next, we'll improve it with\:

1. Better professional UI.
2. More accurate CIN validation and error messages.
3. Official company information lookup.
4. Better result cards and mobile responsiveness.

We'll build this properly so that you can confidently explain every part during your FileSure interview.

## Prompt:
12/31/2026, 5:54:40 PM

you said one small security improvement where to to add this once give full code

## Response:
12/31/2026, 5:52:00 PM · gpt-6

Sure\! Replace your **entire `script.js` file** with the code below. I've already included the security improvement (`escapeHTML`\) in the correct place. You don't need to add anything separately.

## Complete updated `script.js` code

```javascript

const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const cinInput = document.getElementById("cinInput");
const results = document.getElementById("results");

// Indian state and union territory codes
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

// Common company category codes
const companyTypes = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company"
};

// SECURITY IMPROVEMENT
// Prevents unsafe HTML from being inserted into the page
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Check all entered numbers
checkBtn.addEventListener("click", function () {

    results.innerHTML = "";

    const input = cinInput.value.trim();

    if (input === "") {
        results.innerHTML =
            '<p class="invalid">Please enter a CIN or LLPIN number.</p>';
        return;
    }

    const numbers = input.split("\n").filter(line => line.trim() !== "");

    numbers.forEach(number => {

        const value = number.trim().toUpperCase();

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

    const listingStatus = listingCode === "L"
        ? "Listed"
        : "Unlisted";

    const companyType = companyTypes[typeCode] ||
        "Other / Unrecognized category (" + typeCode + ")";

    const card = document.createElement("div");

    card.className = "result-card";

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

    const card = document.createElement("div");

    card.className = "result-card";

    card.innerHTML = `
        <h3>${escapeHTML(llpin)}</h3>

        <p class="valid">✓ Valid LLPIN format</p>

        <p><strong>Entity:</strong> Limited Liability Partnership (LLP)</p>

        <p><strong>Listing Status:</strong> Not applicable</p>

        <p><strong>State:</strong> Not encoded in LLPIN</p>

        <p><strong>Year of Incorporation:</strong> Not encoded in LLPIN</p>

        <p><strong>Registration Details:</strong>
        Require official registry lookup.</p>
    `;

    results.appendChild(card);
}

// Display invalid number and its error
function showInvalid(number, reason) {

    const card = document.createElement("div");

    card.className = "result-card";

    card.innerHTML = `
        <h3>${escapeHTML(number)}</h3>

        <p class="invalid">✗ Invalid format</p>

        <p><strong>Reason:</strong> ${escapeHTML(reason)}</p>
    `;

    results.appendChild(card);
}

// Clear input and results
clearBtn.addEventListener("click", function () {

    cinInput.value = "";
    results.innerHTML = "";

});
```

## What should you do now?

1. Open VS Code.
2. Open your `script.js` file.
3. Press `Ctrl + A` to select all existing code.
4. Delete it.
5. Paste the complete updated code above.
6. Press `Ctrl + S` to save.
7. Open your website in Chrome and test it.

(Security improvement included)

The `escapeHTML()` function now protects all user-provided values displayed in the result cards against HTML injection.

**Next\:** Send me a screenshot after running your website. I'll check whether everything is working correctly before we move to the next stage.

## Prompt:
12/31/2026, 5:54:10 PM

I have no access to send another screenshot to you .

## Response:
12/31/2026, 5:54:13 PM · gpt-6

That's completely okay\! 😊 You don't need to send a screenshot. We can continue without it.

Let's check your website using a few simple tests.

### Please test these 4 inputs

| Input | Expected result |
|--------|--------|
| `L17110MH1973PLC019786` | Valid CIN format |
| `AAA-1234` | Valid LLPIN format |
| `12345` | Invalid format |
| Empty input | Please enter a CIN or LLPIN number |

### Tell me what happens when you test.

**Is your website running correctly?**

Yes, all four tests work correctly.

Some tests work, but some don't.

Website opens, but the page is blank.

Website is not opening.

I haven't run the website yet.

**If there is an error, what does it say? (Optional)**

[Textarea placeholder: Type the error message here\.\.\.] (Current value unavailable.)

[Submit]

We'll fix any problems first and then move to the professional UI and advanced features. No need to rush\!

## Prompt:
12/31/2026, 5:59:18 PM

My FileSure CIN Checker status: all. Error details: No additional details. Please guide me with the next step.

## Response:
12/31/2026, 5:56:40 PM · gpt-6

Excellent\! 🎉 Your first version is working correctly. Now let's move to **Stage 2: Improve the CIN Checker**\.

Your basic website is ready. Now we need to make it more professional and closer to FileSure's requirements.

We'll work on these improvements\:

1. Better validation messages.
2. More accurate CIN and LLPIN format checking.
3. Better company-type identification.
4. More professional result cards.
5. Clear distinction between format validation and actual company verification.

**Important\:** A number passing a format check doesn't prove that it belongs to a real, active company. We'll make that distinction clear in our results.

## Step 2A: Make your website look professional

First, let's improve the design without changing your working JavaScript.

Open `style.css`, press `Ctrl + A`, delete the old code and paste this improved version.

```css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f7fc;
    color: #1e293b;
    min-height: 100vh;
}

.navbar {
    background: #172554;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar h2 {
    font-size: 26px;
    letter-spacing: 0.5px;
}

.navbar span {
    color: #cbd5e1;
    font-size: 14px;
}

.container {
    width: 90%;
    max-width: 900px;
    margin: 55px auto;
}

.hero {
    text-align: center;
    margin-bottom: 40px;
}

.tag {
    color: #2563eb;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
    margin-bottom: 16px;
}

.hero h1 {
    color: #172554;
    font-size: 40px;
    margin-bottom: 15px;
}

.hero p:last-child {
    color: #64748b;
    line-height: 1.7;
    font-size: 16px;
}

.checker {
    background: white;
    padding: 35px;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
}

.checker label {
    display: block;
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 14px;
}

textarea {
    width: 100%;
    min-height: 150px;
    padding: 18px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    font-size: 15px;
    font-family: monospace;
    resize: vertical;
    outline: none;
    transition: 0.2s;
}

textarea:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}

.hint {
    color: #64748b;
    font-size: 13px;
    margin-top: 12px;
}

.buttons {
    display: flex;
    gap: 12px;
    margin-top: 24px;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 14px 26px;
    border-radius: 9px;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
}

button:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
}

.clear-btn {
    background: #e2e8f0;
    color: #334155;
}

.clear-btn:hover {
    background: #cbd5e1;
}

.results {
    margin-top: 30px;
}

.result-card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    margin-bottom: 18px;
    border: 1px solid #e2e8f0;
    border-left: 5px solid #2563eb;
    box-shadow: 0 4px 15px rgba(15, 23, 42, 0.04);
}

.result-card h3 {
    color: #172554;
    font-size: 17px;
    margin-bottom: 17px;
    overflow-wrap: anywhere;
}

.result-card p {
    color: #475569;
    margin: 12px 0;
    line-height: 1.5;
    font-size: 14px;
    overflow-wrap: anywhere;
}

.valid {
    color: #15803d !important;
    font-weight: bold;
}

.invalid {
    color: #dc2626 !important;
    font-weight: bold;
}

footer {
    text-align: center;
    margin-top: 50px;
    padding-bottom: 30px;
    color: #64748b;
    font-size: 13px;
    line-height: 1.8;
}

@media (max-width: 600px) {

    .navbar {
        padding: 18px 5%;
    }

    .navbar h2 {
        font-size: 21px;
    }

    .navbar span {
        font-size: 11px;
    }

    .container {
        width: 92%;
        margin: 35px auto;
    }

    .hero h1 {
        font-size: 29px;
    }

    .hero p:last-child {
        font-size: 14px;
    }

    .checker {
        padding: 22px;
    }

    .buttons {
        flex-direction: column;
    }

    .buttons button {
        width: 100%;
    }

    .result-card {
        padding: 18px;
    }
}
```

Save using `Ctrl + S` and refresh Chrome.

## What comes next?

After this design improvement, we'll work on a particularly important requirement: **real company information**\.

Your current website only decodes information from the CIN. It cannot confirm whether a company is actually registered, active, or listed.

We'll investigate how to connect reliable company records and handle unavailable information properly.

For now, complete this CSS update. Then tell me\:

**Does your website look better after updating the CSS?**

We will proceed to the next feature once this is done.

## Prompt:
12/31/2026, 5:58:52 PM

no it looking same after changing also

## Response:
12/31/2026, 5:58:52 PM · gpt-6

No problem\! This usually happens because the browser hasn't loaded the updated CSS file or the wrong file was edited. Let's fix it step by step.

### Step 1: Check your file structure

In VS Code, make sure your files look exactly like this\:

**filesure-cin-checker**

`index.html`

`style.css`

`script.js`

All three files should be in the same folder.

### Step 2: Check your HTML connection

Open `index.html`\.

Inside the `head` section, make sure this line exists\:

```html
<link rel="stylesheet" href="style.css">
```

### Step 3: Save and refresh

1. Open `style.css`\.
2. Press `Ctrl + S`\.
3. Go to Chrome.
4. Press `Ctrl + Shift + R` to force refresh.
5. Check whether the design changes.

### Step 4: Check whether CSS is loading

At the very bottom of your `style.css`, temporarily add\:

```css
body {
    background: red !important;
}
```

Save and refresh Chrome.

- If the background becomes red, CSS is connected.
- If it stays the same, your CSS file isn't loading correctly.

Remove this temporary code after testing.

---

### Tell me one thing\:

**After adding the temporary red background, what happened?**

The background changed to red.

The background stayed the same.

I got an error or cannot find the file.

[Submit]

We'll identify the exact problem before moving forward. 😊

## Prompt:
12/31/2026, 6:06:31 PM

My CSS troubleshooting result: notchanged. Please help me fix it.

## Response:
12/31/2026, 6:06:33 PM · gpt-6

No problem\! Since the background **did not change to red**, your `style.css` is probably not connected to `index.html`, or the browser is opening a different project folder. Let's fix it step by step.

### Step 1: Check your folder structure

In VS Code, your files should look exactly like this\:

```text

filesure-cin-checker/
│
├── index.html
├── style.css
└── script.js
```

**Important\:** All three files must be inside the same folder.

### Step 2: Check your HTML link

Open `index.html`\. Inside the `<head>` section, make sure this line is present\:

```html
<link rel="stylesheet" href="./style.css">
```

For example\:

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FileSure - CIN Checker</title>
    <link rel="stylesheet" href="./style.css">
</head>
```

### Step 3: Test whether the CSS file is loading

Open `style.css`, delete its contents temporarily, and paste this\:

```css
body {
    background-color: red !important;
}

h1 {
    color: yellow !important;
}
```

Save both files using **Ctrl + S**\.

Now refresh your website using **Ctrl + Shift + R**\.

### Step 4: Tell me what happened

**What does your website look like now?**

The background changed to red.

Still looks the same (no red background).

I see an error or the website is not opening.

[Submit]

Don't worry-we'll fix this before moving to the next part of FileSure.

## Prompt:
12/31/2026, 6:12:39 PM

The background is still unchanged. Help me check the file paths and folder structure.

## Response:
12/31/2026, 6:12:40 PM · gpt-6

Okay\! This confirms that the browser is probably not loading the `style.css` file you're editing. Let's check the exact file paths.

### Step 1: Open the correct project folder

1. Open VS Code.
2. Click **File → Open Folder**\.
3. Select your `filesure-cin-checker` folder.
4. Click **Select Folder**\.

Your VS Code Explorer (left side) should show\:

[![Codédex | Create a To-Do List App with HTML, CSS, and JavaScript](https://images.openai.com/static-rsc-4/2DKjC_CMDJDA3bT6feLuKPWKG4iotSyJGFtBw3wwkDeyJ9v-r7pJqXCNPpzkOhDxKOp4fAhtSE7apnoeuJp36mrrWdpU3fipOJJLFkJjQ6BIib8DJJ2wltHcFNm5XJKMioau4SXY2ENJC9OhCk-yEjtwLM188pYngRcqsE2Jp9vx71Ig0Z6z-i9PRNqL7rhd?purpose=fullsize)](https://www.codedex.io/projects/create-a-to-do-list-app-with-html-css-js)

### Step 2: Check the file names

Make sure the files are named exactly\:

- `index.html`
- `style.css`
- `script.js`

Watch out for these mistakes\:

- `style.css.txt`
- `Style.css`
- `style (1).css`
- `style.css` inside another folder

### Step 3: Check the HTML path

Open `index.html` and find this line inside `<head>`\:

```html
<link rel="stylesheet" href="./style.css">
```

If your CSS is inside a folder named `css`, the path must instead be\:

```html
<link rel="stylesheet" href="./css/style.css">
```

### Step 4: Check which website you're opening

In VS Code\:

1. Right-click `index.html`\.
2. Select **Open with Live Server** \(if you have the Live Server extension).
3. Check whether the website opens in Chrome.
4. Refresh the page.

### Step 5: Tell me your folder structure

Please type what you see in the VS Code Explorer. You can copy and fill this\:

**1\. Project folder name**

[Input value unavailable]

**2\. Exact CSS filename**

[Input value unavailable]

**3\. Link inside index.html**

[Input value unavailable]

**4\. How are you opening the website?**

Live Server

Double-clicking index.html

Other

[Submit details]

I'll use your answers to identify the problem and give you the exact correction.

## Prompt:
12/31/2026, 6:18:52 PM

My FileSure folder details: Project folder: filesure-cin-checker; CSS filename: style.css; HTML stylesheet link: ./style.css; Website opening method: Live Server. Help me fix the CSS.

## Response:
12/31/2026, 6:16:12 PM · gpt-6

Good\! Your folder name, CSS filename, and HTML link all look correct. So let's check whether **Live Server is opening the correct `index.html` file**\.

### Step 1: Stop Live Server

1. Go to VS Code.
2. Look at the bottom-right corner.
3. Click **Port: 5500** or **Go Live** if Live Server is running.
4. Stop the current server.

### Step 2: Open your project folder again

1. Click **File → Open Folder**\.
2. Select `filesure-cin-checker`\.
3. In the Explorer, double-click `index.html`\.
4. Right-click it and select **Open with Live Server**\.

### Step 3: Check the actual CSS file location

In VS Code\:

1. Right-click `style.css` in Explorer.
2. Select **Copy Path**\.
3. Check that its location ends with\:

```text
filesure-cin-checker\style.css
```

Also right-click `index.html` and select **Copy Path**\. Its location should end with\:

```text
filesure-cin-checker\index.html
```

Both files should have the same parent folder.

### Step 4: Try a direct browser test

While your website is open, add `/style.css` to the end of the website address.

For example, if your website address is\:

```text
http://127.0.0.1:5500/index.html
```

Open\:

```text
http://127.0.0.1:5500/style.css
```

You should see your CSS code as plain text.

- If you see CSS code, the file is accessible.
- If you see a 404 error, Live Server cannot find the CSS file at that location.

### Step 5: Tell me the result

**What happens when you open `/style.css` in Chrome?**

I can see my CSS code.

I get a 404 Not Found error.

Something else happens.

[Submit result]

We'll identify the exact issue from this test rather than changing random code.

## Prompt:
12/31/2026, 6:19:51 PM

C:\Users\user\OneDrive\Desktop\filesure_cin_checker\style.css

## Response:
12/31/2026, 6:19:52 PM · gpt-6

Great\! Your actual CSS file path is\:

```text
C:\Users\user\OneDrive\Desktop\filesure_cin_checker\style.css
```

I noticed one important difference: your actual folder name is **`filesure_cin_checker`** \(underscores), not `filesure-cin-checker` \(hyphens).

This may be why we're editing or opening different folders.

### Let's fix it

**Step 1.** In VS Code, click **File → Open Folder**\.

**Step 2.** Select this exact folder\:

```text
C:\Users\user\OneDrive\Desktop\filesure_cin_checker
```

**Step 3.** Check that the Explorer shows these three files together\:

```text
filesure_cin_checker
    ├── index.html
    ├── style.css
    └── script.js
```

**Step 4.** Open `index.html` and confirm this line\:

```html
<link rel="stylesheet" href="./style.css">
```

**Step 5.** Save all files, stop Live Server, and start it again by right-clicking this folder's `index.html` and selecting **Open with Live Server**\.

### One small question

Is your `index.html` also inside this exact folder?

Yes, both files are in the same folder.

No, index.html is in another folder.

I'm not sure.

[Submit]



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)