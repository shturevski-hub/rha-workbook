// script.js

// --- Hardcoded Self-Pay Prices Data ---
// This is the array you will edit in Notepad to update self-pay prices.
const selfPayPricesData = [
    { service: "Initial Intake Session", price: 200.00, note: "For all new clients, up to 60 minutes." },
    { service: "Standard Follow-up Session", price: 125.00, note: "Existing clients, 45-50 minutes." },
    { service: "Brief Check-in Session", price: 75.00, note: "Quick update, 20-25 minutes (phone/video)." },
    { service: "Couples/Family Session", price: 180.00, note: "Per 60-minute session." },
    { service: "Consultation Call (15 min)", price: 0.00, note: "Free brief introductory call." },
    { service: "Report Writing/Documentation", price: 50.00, note: "Per 30 minutes, non-session time." }
];

// --- Function to Display Self-Pay Prices ---
function displaySelfPayPrices() {
    const tableBody = document.getElementById('price-table-body');
    if (!tableBody) {
        // If we are not on the selfPayPrices.html page, do nothing.
        return;
    }

    let htmlContent = '';
    if (selfPayPricesData.length === 0) {
        htmlContent = '<tr><td colspan="3">No self-pay prices currently listed.</td></tr>';
    } else {
        selfPayPricesData.forEach(item => {
            htmlContent += `
                <tr>
                    <td>${item.service}</td>
                    <td>${item.price === 0 ? 'FREE' : `$${item.price.toFixed(2)}`}</td>
                    <td>${item.note}</td>
                </tr>
            `;
        });
    }
    tableBody.innerHTML = htmlContent;
}

// --- Navigation Active State (Optional but good for UX) ---
function setActiveNavLink() {
    const navLinks = document.querySelectorAll('nav a');
    const currentPage = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}


// --- Execute functions when the DOM is fully loaded ---
document.addEventListener('DOMContentLoaded', () => {
    displaySelfPayPrices(); // Attempt to display prices if on the right page
    setActiveNavLink();    // Set the active navigation link
});

// --- Data Structure ---
// Data is organized into arrays for each major section in the image.

const baseRateVisitCharges = [
    {
        service: `"Self-Pay" Office Visit`,
        price: `$125`,
        notes: `Includes all **basic** in-house tests, injections, x-rays, and procedures except for those listed below under Add-on Service Charges. This rate shall be charged anytime a Provider provides the treatment.`,
    },
    {
        service: `Behavioral Health Initial Visit`,
        price: `$150`,
        notes: `Scheduled unit with Behavioral Health Team. **Drug screen not included**`,
    },
    {
        service: `Behavioral Health Follow-up Visit`,
        price: `$90`,
        notes: `All testing outside of Fast Pace that requires additional certification will result in additional charges.`,
    },
    {
        service: `Telehealth Visit`,
        price: `$85`,
        notes: `Scheduled visit with Telehealth Team. **Additional Testing is not included**`,
    },
    {
        service: `EPSDT, Well Visits, or DOT Physicals`,
        price: `$125`,
        notes: `All testing outside of Fast Pace is not included.`,
    },
    {
        service: `Simple Work Physical (1 page), Childcare, Sports, or Basic Student`,
        price: `$25`,
        notes: `All testing outside of Fast Pace that requires additional certification will result in additional charges.`,
    },
    {
        service: `Forms Fees`,
        price: `$25`,
        notes: `FMLA paperwork, etc.`,
    },
];

const addonServiceCharges = [
    {
        service: `Drug Testing (not included in the Base Rate Visit Charge)`,
        price: `$65`,
        notes: `**Self-Pay Visit** Required with visit.`,
    },
    {
        service: `Note for Self-Pay Drug Screen`,
        price: `$65`,
        notes: `An additional $65 is required to send the specimen to the lab for confirmation testing and results. If the additional $65 is not paid, the specimen cannot be sent out, and results will be unavailable.`,
    },
    {
        service: `Rapid Testing COMBO Test (Salts 2 FLU + SARS Antigen FIA test)`,
        price: `$35`,
        notes: `CPT 87400`,
    },
    {
        service: `Rapid Testing - Salfa COVID only and FLU A & B testing`,
        price: `$35`,
        notes: `CPT (87426 & 87804)`,
    },
    {
        service: `IV Hydration and/or Therapy including any medications used.`,
        price: `$150`,
        notes: `This is for any amount of time for Hydration or Therapy.`,
    },
];

const vaccinesData = [
    { name: `Tetanus Vaccine (Td)`, price: `$36` },
    { name: `Tdap Vaccine`, price: `$65` },
    { name: `MMR Vaccine`, price: `$125` },
    { name: `Varicella Vaccine`, price: `$220` },
    { name: `ProQuad Vaccine (MMR + Varicella)`, price: `$360` },
    { name: `Trumenba Vaccine (Meningococcal Group B)`, price: `$220` },
    { name: `Hepatitis B Vaccine`, price: `$115` },
    { name: `Gardasil 9 Vaccine`, price: `$340` },
    { name: `Pevnar 13 Vaccine`, price: `$220` },
];

const labsData = [
    { code: `85025`, description: `CBC w/ Differential`, price: `$30` },
    { code: `85027`, description: `CBC without Differential`, price: `$20` },
    // Venipuncture row is handled by adjusting the code/description for a cleaner data structure
    { code: `Venipuncture Charge`, description: `(Omit charge if no venipuncture)`, price: `$4` },
];


// --- Rendering Logic ---

/**
 * Creates and appends a row for services (Base Rate & Add-on) with a description/notes column and a price column.
 * @param {HTMLElement} tbody - The table body to append the row to.
 * @param {string} service - The main service description.
 * @param {string} price - The price of the service.
 * @param {string} [notes=''] - Any additional notes for the service.
 */
function createServiceRow(tbody, service, price, notes = '') {
    const row = document.createElement('tr');

    const serviceCell = document.createElement('td');
    
    // Check for the special 'Note for Self-Pay Drug Screen' to format it uniquely
    if (service === 'Note for Self-Pay Drug Screen') {
        serviceCell.innerHTML = `**${service}**: <small>${notes}</small>`;
    } else {
        serviceCell.innerHTML = `<strong>${service}</strong><br><small>${notes}</small>`;
    }

    row.appendChild(serviceCell);

    const priceCell = document.createElement('td');
    priceCell.textContent = price;
    priceCell.classList.add('price-cell'); // Used for styling the price column
    row.appendChild(priceCell);

    tbody.appendChild(row);
}

/**
 * Renders the Base Rate Visit Charges and Add-on Charges into their respective tables.
 */
function renderBaseRatesAndAddons() {
    // 1. Base Rate Visit Charges
    const baseRateBody = document.getElementById('base-rate-table-body');
    if (baseRateBody) {
        baseRateBody.innerHTML = ''; // Clear loading text
        baseRateVisitCharges.forEach(item => {
            createServiceRow(baseRateBody, item.service, item.price, item.notes);
        });
    }

    // 2. Add-on Service Charges
    const addonBody = document.getElementById('addon-table-body');
    if (addonBody) {
        addonBody.innerHTML = ''; // Clear loading text
        addonServiceCharges.forEach(item => {
            createServiceRow(addonBody, item.service, item.price, item.notes);
        });
    }
}

/**
 * Renders the Vaccines data into its table.
 */
function renderVaccines() {
    const vaccinesBody = document.getElementById('vaccines-table-body');
    if (vaccinesBody) {
        vaccinesBody.innerHTML = ''; // Clear loading text

        vaccinesData.forEach(item => {
            const row = document.createElement('tr');

            const nameCell = document.createElement('td');
            nameCell.textContent = item.name;
            row.appendChild(nameCell);

            const priceCell = document.createElement('td');
            priceCell.textContent = item.price;
            priceCell.classList.add('price-cell');
            row.appendChild(priceCell);

            vaccinesBody.appendChild(row);
        });
    }
}

/**
 * Renders the Labs in House data into its table.
 */
function renderLabs() {
    const labsBody = document.getElementById('labs-table-body');
    if (labsBody) {
        labsBody.innerHTML = ''; // Clear loading text

        labsData.forEach(item => {
            const row = document.createElement('tr');

            const codeCell = document.createElement('td');
            // Merge Code and Description for Venipuncture to fit 2-cell layout
            if (item.code === 'Venipuncture Charge') {
                 codeCell.innerHTML = `<strong>${item.code}</strong> ${item.description}`;
                 codeCell.setAttribute('colspan', '2'); // Span across Code and Description columns
            } else {
                codeCell.textContent = item.code;
            }
            row.appendChild(codeCell);
            
            // Only add the Description cell if it's not the Venipuncture row
            if (item.code !== 'Venipuncture Charge') {
                const descCell = document.createElement('td');
                descCell.textContent = item.description;
                row.appendChild(descCell);
            }

            const priceCell = document.createElement('td');
            priceCell.textContent = item.price;
            priceCell.classList.add('price-cell');
            row.appendChild(priceCell);

            labsBody.appendChild(row);
        });
    }
}

// Initial render call when the script loads
document.addEventListener('DOMContentLoaded', () => {
    // These functions call the data and populate the tables based on the IDs provided in the HTML.
    renderBaseRatesAndAddons();
    renderVaccines();
    renderLabs();
});