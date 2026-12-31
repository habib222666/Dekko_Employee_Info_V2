const SUPABASE_URL = 'https://' + 'jnkpswbieqoprvvkhxvu' + '.supabase.co';

/* ANDROID APP DETECTION */
if (navigator.userAgent.includes("DekkoEmployeeInfoAndroid")) {
    document.documentElement.classList.add("dekko-android-app");
}
const SUPABASE_KEY = "sb_publishable_q0cxNXSQ7iFRmCOqonhWOw_Xnt0FEnP";

const rememberLogin =
    document.getElementById("rememberLogin");


/* =========================
   ELEMENTS
========================= */

const employeeList = document.getElementById("employeeList");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const resultCount = document.getElementById("resultCount");
const departmentSection = document.getElementById("departmentSection");
const departmentCards = document.getElementById("departmentCards");
const allDepartmentsButton = document.getElementById("allDepartmentsButton");
const allEmployeesButton = document.getElementById("allEmployeesButton");
const allFactoryEmployeesButton = document.getElementById("allFactoryEmployeesButton");
const favoriteEmployeesButton = document.getElementById("favoriteEmployeesButton");
const departmentPage = document.getElementById("departmentPage");
const departmentPageTitle = document.getElementById("departmentPageTitle");
const departmentEmployeeList = document.getElementById("departmentEmployeeList");
const departmentBackButton = document.getElementById("departmentBackButton");
const favoritePage = document.getElementById("favoritePage");
const favoriteEmployeeList = document.getElementById("favoriteEmployeeList");
const favoriteBackButton = document.getElementById("favoriteBackButton");
const birthdayButton = document.getElementById("birthdayButton");
const birthdayPage = document.getElementById("birthdayPage");
const birthdayBackButton = document.getElementById("birthdayBackButton");
const birthdayEmployeeList = document.getElementById("birthdayEmployeeList");
const birthdayMonths = document.getElementById("birthdayMonths");
const allEmployeesPage = document.getElementById("allEmployeesPage");
const allEmployeesBackButton = document.getElementById("allEmployeesBackButton");

let currentEmployeeSource = "headoffice";

function favoriteStorageKey(source = currentEmployeeSource) {
    return source === "factory"
        ? "favoriteEmployees_factory"
        : "favoriteEmployees_headoffice";
}

// Keep existing web favorites by migrating the old shared list to Head Office.
if (
    localStorage.getItem("favoriteEmployees_headoffice") === null &&
    localStorage.getItem("favoriteEmployees") !== null
) {
    localStorage.setItem(
        "favoriteEmployees_headoffice",
        localStorage.getItem("favoriteEmployees")
    );
}

let favoriteEmployees = JSON.parse(
    localStorage.getItem(favoriteStorageKey()) || "[]"
).map(String);

function isFavorite(employee) {
    return favoriteEmployees.includes(String(employee.employee_no));
}

async function toggleFavorite(employee, source = currentEmployeeSource) {
    const employeeNo = String(employee.employee_no);
    const key = favoriteStorageKey(source);
    const sourceFavorites = JSON.parse(localStorage.getItem(key) || "[]").map(String);
    const newFavorite = !sourceFavorites.includes(employeeNo);
    const nextFavorites = newFavorite
        ? [...new Set([...sourceFavorites, employeeNo])]
        : sourceFavorites.filter(id => id !== employeeNo);

    localStorage.setItem(key, JSON.stringify(nextFavorites));
    if (source === currentEmployeeSource) favoriteEmployees = nextFavorites;

    // Favorites remain device-local; no employee table is updated.
    employee.favorite = newFavorite;
}


departmentBackButton.addEventListener("click", function() {

    detailsPage.style.display = "none";
    allEmployeesPage.style.display = "none";
    favoritePage.style.display = "none";
    birthdayPage.style.display = "none";

    if (departmentEmployeeList.style.display !== "none") {

        departmentEmployeeList.style.display = "none";
        departmentEmployeeList.innerHTML = "";

        departmentCards.style.display = "grid";
        departmentPage.style.display = "block";
        departmentPageTitle.textContent = "🏢 All Departments (Head Office)";

    } else {

        departmentPage.style.display = "none";
        departmentCards.style.display = "none";

        listPage.style.display = "block";
        departmentSection.style.display = "block";
        employeeList.style.display = "block";

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const listPage = document.getElementById("listPage");
const detailsPage = document.getElementById("detailsPage");
const employeeDetails = document.getElementById("employeeDetails");
const backButton = document.getElementById("backButton");

const adminButton = document.getElementById("adminButton");

function updateDashboardAdminState() {
    const adminBtn = document.getElementById("adminButton");
    const salaryBtn = document.getElementById("salaryButton");
    const createBtn = document.getElementById("createNewEmployeeButton");
    const employeeIdCardButton = document.getElementById("employeeIdCardDashboardButton");
    const isMainAdmin = Boolean(accessToken && employeeAccessRole === "admin");
    if (employeeIdCardButton) employeeIdCardButton.hidden = !isMainAdmin;


    const unlocked = Boolean(accessToken);

    if (adminBtn) adminBtn.textContent = unlocked ? "Logout" : "Admin Login";

    [salaryBtn, createBtn].forEach(button => {
        if (!button) return;
        const label = button.querySelector(".dashboard-label");
        if (!label) return;

        const title = label.querySelector(".dashboard-title");
        if (title) {
            if (button.id === "salaryButton") {
                title.textContent = "Salary Portal";
            } else {
                title.textContent = unlocked
                    ? "Create New Employee"
                    : "Create New Employee";
            }
        }
    });
}


/* Dashboard card text auto-fit */
(function setupDashboardCardAutoFit() {
    const header = document.getElementById("departmentHeader");
    if (!header) return;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    function fitText(el, base, minimum) {
        if (!el || !context || !el.clientWidth) return;
        const css = getComputedStyle(el);
        const text = el.textContent || "";
        context.font = `${css.fontWeight} ${base}px ${css.fontFamily}`;
        const measured = context.measureText(text).width;
        const size = measured > el.clientWidth && measured > 0
            ? Math.max(minimum, base * el.clientWidth / measured)
            : base;
        el.style.setProperty("font-size", `${size}px`, "important");
    }

    function fitAll() {
        header.querySelectorAll(":scope > button .dashboard-title")
            .forEach(el => fitText(el, 15, 10));
        header.querySelectorAll(":scope > button .dashboard-subtitle")
            .forEach(el => fitText(el, 12, 9));
    }

    let pending = false;
    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            fitAll();
        });
    }

    fitAll();
    window.addEventListener("resize", schedule, { passive: true });
    if (window.ResizeObserver) {
        const ro = new ResizeObserver(schedule);
        ro.observe(header);
        header.querySelectorAll(":scope > button").forEach(card => ro.observe(card));
    }
    new MutationObserver(schedule).observe(header, {
        childList: true, subtree: true, characterData: true
    });
    if (document.fonts?.ready) document.fonts.ready.then(schedule);
})();


const loginPage = document.getElementById("loginPage");
const loginBackButton = document.getElementById("loginBackButton");
const adminEmail = document.getElementById("adminEmail");
const adminPassword = document.getElementById("adminPassword");
const loginButton = document.getElementById("loginButton");
const forgotPasswordButton = document.getElementById("forgotPasswordButton");
const resetPasswordPage = document.getElementById("resetPasswordPage");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");
const updatePasswordButton = document.getElementById("updatePasswordButton");
const resetStatus = document.getElementById("resetStatus");
const loginStatus = document.getElementById("loginStatus");

const adminPage = document.getElementById("adminPage");
const adminBackButton = document.getElementById("adminBackButton");
const logoutButton = document.getElementById("logoutButton");

const employeeSelect = document.getElementById("employeeSelect");
const photoInput = document.getElementById("photoInput");
const uploadPhotoButton = document.getElementById("uploadPhotoButton");
const uploadStatus = document.getElementById("uploadStatus");


let employees = [];


/* =========================
   SUPABASE AUTH
========================= */

let accessToken = null;
window.getDekkoSignatureAdminToken = () => accessToken;

const hashParams = new URLSearchParams(
    window.location.hash.substring(1)
);

if (hashParams.get("access_token")) {

    accessToken = hashParams.get("access_token");

    listPage.style.display = "none";
    detailsPage.style.display = "none";
    loginPage.style.display = "none";
    adminPage.style.display = "none";
    resetPasswordPage.style.display = "block";
}



/* =========================
   DESIGNATION NORMALIZATION
========================= */

const DESIGNATION_RANK = new Map([
    ["Executive Director", 1],

    ["Chief Financial Officer", 2],
    ["Chief Marketing Officer", 2],
    ["Head of Operation", 2],
    ["General Manager", 2],
    ["General Manager & Head", 2],
    ["Head of General Operations", 2],

    ["Head of Planning", 3],
    ["Head of Supply Chain Management", 3],
    ["Head of HR & Administration", 3],
    ["Divisional Head", 3],
    ["Head of CS", 3],

    ["Deputy General Manager", 4],
    ["Regional Sales Head (DGM)", 4],

    ["Asst. General Manager", 5],
    ["Team Lead AGM", 5],

    ["Sr. Manager", 6],
    ["In Charge", 6],

    ["Manager", 7],
    ["Lab Manager", 7],

    ["Deputy Manager", 8],
    ["Dy. Manager", 8],
    ["Regional Team Lead", 8],

    ["Assistant Manager", 9],
    ["Asst. Manager", 9],
    ["CS Team Lead", 9],
    ["Team Lead", 9],

    ["Sr. Executive", 10],
    ["Sr. Designer", 10],
    ["Sr. Creative Designer", 10],
    ["Sr. Supervisor", 10],
    ["Sr. Production Officer", 10],
    ["Sr. Welfare Officer", 10],
    ["Sr. Assistant", 10],
    ["Sr. Operator", 10],
    ["Sr. Proof Reader", 10],

    ["Executive", 11],
    ["Executive-ECR", 11],
    ["Designer", 11],
    ["Graphics Designer", 11],
    ["3D Designer", 11],
    ["Fashion Designer", 11],
    ["Interior Designer", 11],
    ["Creative Designer", 11],
    ["Supply Chain Analyst", 11],
    ["Supervisor", 11],
    ["Medical Officer", 11],
    ["Chemist", 11],
    ["Operator", 11],
    ["Sub Assistant Engineer", 11],
    ["Sub Asst. Engineer", 11],

    ["Jr. Executive", 12],
    ["Jr. Merchandiser", 12],
    ["Jr. Supervisor", 12],
    ["Jr. Operator", 12],

    ["Data Management Officer", 13],
    ["Pattern Master", 13],
    ["Data Entry Operator", 13],
    ["Computer Operator", 13],
    ["Store Keeper", 13],
    ["Jr. Operator (Store)", 13],

    ["Intern", 14],

    ["Messenger", 15],
    ["Office Assistant", 15],

    ["Driver", 16],

    ["Delivery Man", 17]
]);

const DESIGNATION_ORDER = [...DESIGNATION_RANK.keys()];

const DESIGNATION_ALIASES = new Map([
    ["executive director (ed)", "Executive Director"],
    ["chief financial officer (cfo)", "Chief Financial Officer"],
    ["chief marketing officer (cmo)", "Chief Marketing Officer"],
    ["deputy general manager (dgm)", "Deputy General Manager"],
    ["asst. general manager (agm)", "Asst. General Manager"],
    ["data management officer (dmo)", "Data Management Officer"],
    ["executive director", "Executive Director"],
    ["ed", "Executive Director"],

    ["chief financial officer", "Chief Financial Officer"],
    ["cfo", "Chief Financial Officer"],
    ["chief marketing officer", "Chief Marketing Officer"],
    ["cmo", "Chief Marketing Officer"],
    ["head of operation", "Head of Operation"],
    ["general manager", "General Manager"],
    ["general manager & head", "General Manager & Head"],
    ["head of general operations", "Head of General Operations"],

    ["head of planning", "Head of Planning"],
    ["head of supply chain management", "Head of Supply Chain Management"],
    ["head of hr & administration", "Head of HR & Administration"],
    ["divisional head", "Divisional Head"],
    ["head of cs", "Head of CS"],

    ["deputy general manager", "Deputy General Manager"],
    ["dgm", "Deputy General Manager"],
    ["regional sales head (dgm)", "Regional Sales Head (DGM)"],

    ["asst. general manager", "Asst. General Manager"],
    ["agm", "Asst. General Manager"],
    ["team lead agm", "Team Lead AGM"],

    ["sr. manager", "Sr. Manager"],
    ["in charge", "In Charge"],

    ["manager", "Manager"],
    ["lab manager", "Lab Manager"],

    ["deputy manager", "Deputy Manager"],
    ["dy. manager", "Dy. Manager"],
    ["regional team lead", "Regional Team Lead"],

    ["assistant manager", "Assistant Manager"],
    ["asst. manager", "Asst. Manager"],
    ["cs team lead", "CS Team Lead"],
    ["team lead", "Team Lead"],

    ["sr. executive", "Sr. Executive"],
    ["sr. designer", "Sr. Designer"],
    ["sr. creative designer", "Sr. Creative Designer"],
    ["sr. supervisor", "Sr. Supervisor"],
    ["sr. production officer", "Sr. Production Officer"],
    ["sr. welfare officer", "Sr. Welfare Officer"],
    ["sr. assistant", "Sr. Assistant"],
    ["sr. operator", "Sr. Operator"],
    ["sr. proof reader", "Sr. Proof Reader"],

    ["executive", "Executive"],
    ["executive-ecr", "Executive-ECR"],
    ["designer", "Designer"],
    ["graphics designer", "Graphics Designer"],
    ["3d designer", "3D Designer"],
    ["fashion designer", "Fashion Designer"],
    ["interior designer", "Interior Designer"],
    ["creative designer", "Creative Designer"],
    ["supply chain analyst", "Supply Chain Analyst"],
    ["supervisor", "Supervisor"],
    ["medical officer", "Medical Officer"],
    ["chemist", "Chemist"],
    ["operator", "Operator"],
    ["sub assistant engineer", "Sub Assistant Engineer"],
    ["sub asst. engineer", "Sub Asst. Engineer"],

    ["jr. executive", "Jr. Executive"],
    ["jr. merchandiser", "Jr. Merchandiser"],
    ["jr. supervisor", "Jr. Supervisor"],
    ["jr. operator", "Jr. Operator"],

    ["data management officer", "Data Management Officer"],
    ["dmo", "Data Management Officer"],
    ["pattern master", "Pattern Master"],
    ["data entry operator", "Data Entry Operator"],
    ["computer operator", "Computer Operator"],
    ["store keeper", "Store Keeper"],
    ["jr. operator (store)", "Jr. Operator (Store)"],

    ["intern", "Intern"],
    ["messenger", "Messenger"],
    ["office assistant", "Office Assistant"],
    ["driver", "Driver"],
    ["delivery man", "Delivery Man"]
]);

function normalizeDesignation(designation) {
    const value = String(designation || "")
        .trim()
        .replace(/\s+/g, " ");

    return DESIGNATION_ALIASES.get(value.toLowerCase())
        || value
        || "Other";
}

function populateDepartmentFilter() {
    const filter = document.getElementById("departmentFilter");
    if (!filter) return;

    const departments = [...new Set(
        employees.map(employee =>
            String(employee.department || "Other").trim()
        ).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    filter.replaceChildren(new Option("All Departments", ""));
    departments.forEach(department => {
        filter.appendChild(new Option(department, department));
    });
}

function populateDesignationFilter() {

    const filter = document.getElementById("designationFilter");

    if (!filter) return;

    const designations = [...new Set(
        employees.map(employee =>
            normalizeDesignation(employee.designation)
        )
    )].filter(Boolean);

    designations.sort((a, b) => {
        const rankA =
            DESIGNATION_RANK.has(a)
                ? DESIGNATION_RANK.get(a)
                : DESIGNATION_ORDER.length;

        const rankB =
            DESIGNATION_RANK.has(b)
                ? DESIGNATION_RANK.get(b)
                : DESIGNATION_ORDER.length;

        if (rankA !== rankB) {
            return rankA - rankB;
        }

        return a.localeCompare(b);
    });

    filter.innerHTML =
        '<option value="">All Designations</option>';

    designations.forEach(designation => {

        const option = document.createElement("option");

        option.value = designation;
        option.textContent = designation;

        filter.appendChild(option);

    });
}

/* =========================
   LOAD EMPLOYEES
========================= */

function getEmployeeDisplayName(employee) {
    const englishName = String(employee?.employee_name || employee?.name || "").trim();
    if (window.DekkoLanguage?.get?.() === "bn") {
        return String(employee?.employee_name_bangla || "").trim() || englishName || "-";
    }
    return englishName || "-";
}

function toBanglaDigits(value) {
    if (window.DekkoLanguage?.get?.() !== "bn") {
        return String(value ?? "");
    }
    return String(value ?? "").replace(/[0-9]/g, digit =>
        "০১২৩৪৫৬৭৮৯"[Number(digit)]
    );
}

async function loadEmployees(source = "headoffice") {
    currentEmployeeSource = source;

    employeeList.innerHTML = "<p>Loading employees...</p>";

    try {
        const viewName = source === "factory"
            ? "employee_directory_factory_public"
            : "employee_directory_public";

        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/${viewName}?select=*`,
            {
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Supabase error: " + response.status);
        }

        employees = await response.json();

        const staffKicker = document.querySelector(
            source === "factory"
                ? "#allFactoryEmployeesButton .dashboard-kicker"
                : "#allEmployeesButton .dashboard-kicker"
        );
        if (staffKicker) {
            const isBangla = window.DekkoLanguage?.get?.() === "bn";

            staffKicker.textContent = isBangla
                ? `${toBanglaDigits(employees.length)} জন কর্মী`
                : source === "factory"
                    ? `${employees.length} FACTORY STAFF`
                    : `${employees.length} STAFF`;
        }


        // Restore favorites saved on this device.
        favoriteEmployees = JSON.parse(
            localStorage.getItem(favoriteStorageKey(source)) || "[]"
        ).map(id => String(id));

        showEmployees(employees);
        populateDesignationFilter();
        populateDepartmentFilter();

        const heading = allEmployeesPage.querySelector("h1");
        if (heading) {
            heading.textContent = source === "factory"
                ? "👥 All Employees (Factory)"
                : "👥 All Employees (Head Office)";
        }

        if (source === "headoffice") {
            showDepartmentCards();
            renderHomeBirthdayCelebrations();
            loadEmployeeSelect();
        }

    } catch (error) {
        console.error(error);
        employeeList.innerHTML = "<p>Employee data load হয়নি।</p>";
        resultCount.textContent = "";
    }
}


/* =========================
   INITIALS
========================= */

function getInitials(name) {

    if (!name) {

        return "E";

    }


    const words =
        name.trim().split(/\s+/);


    if (words.length === 1) {

        return words[0]
            .substring(0, 2)
            .toUpperCase();

    }


    return (
        words[0].charAt(0) +
        words[1].charAt(0)
    ).toUpperCase();

}


/* =========================
   PHOTO URL
========================= */

function getPhoto(employee) {
    const employeeNo = String(
        employee.employee_no || employee.emp_no || employee.employeeNo || ""
    ).trim();

    if (!employeeNo) {
        return '<div class="employee-photo-placeholder">No Photo</div>';
    }

    const storedPhotoPath = String(employee.photo_path || "").trim();
    const cloudinaryPrefix =
        "https" + "://" + "res.cloudinary.com/lnhd3otv/image/upload/";

    const photoUrl = storedPhotoPath.startsWith(cloudinaryPrefix)
        ? storedPhotoPath
        : cloudinaryPrefix + encodeURIComponent(employeeNo) + ".jpg";

    const cacheBustedPhotoUrl = new URL(photoUrl);
    cacheBustedPhotoUrl.searchParams.set("v", Date.now().toString());

    return `
        <img
            src="${cacheBustedPhotoUrl.toString()}"
            alt="Employee photo"
            class="employee-photo"
            loading="lazy"
            onerror="this.outerHTML='<div class=&quot;employee-photo-placeholder&quot;>No Photo</div>'"
        >
    `;
}
const PABX_DEPARTMENT_PASTEL_COLORS = [
    "#F3F8FF", "#FFF3F5", "#F2F9F1", "#FFF9EF", "#F6F1FF",
    "#EFFAF8", "#FFF4EC", "#F1F4FF", "#FFFCED", "#EFF8F2",
    "#FFF0F7", "#F3F5F9", "#EAF6FF", "#FCEFF0", "#ECF8F0",
    "#FFF6E5", "#F1EDFF", "#E8F7F5", "#FCEFE5", "#EDF2FF",
    "#F8EEFA", "#EAF6EF", "#FFF0E6", "#EEF5EA", "#F4F0FF"
];

function getDepartmentPastelColorMap(names) {
    const sortedNames = [...new Set(names)].sort((a, b) =>
        a.localeCompare(b)
    );
    return new Map(sortedNames.map((name, index) => [
        name,
        PABX_DEPARTMENT_PASTEL_COLORS[index] ||
            `hsl(${(index * 137.508) % 360} 65% 96%)`
    ]));
}

function showDepartmentCards() {

    departmentCards.innerHTML = "";

    const departments = {};

    employees.forEach((employee) => {

        const department =
            String(employee.group_department || employee.department || "Other").trim();

        if (!departments[department]) {
            departments[department] = [];
        }

        departments[department].push(employee);
    });

    const departmentNames =
        Object.keys(departments).sort((a, b) =>
            a.localeCompare(b)
        );

    const departmentColorMap =
        getDepartmentPastelColorMap(departmentNames);

    const departmentKicker = document.querySelector(
        "#allDepartmentsButton .dashboard-kicker"
    );
    if (departmentKicker) {
        const isBangla = window.DekkoLanguage?.get?.() === "bn";

        departmentKicker.textContent = isBangla
            ? `${toBanglaDigits(departmentNames.length)}টি বিভাগ`
            : `${departmentNames.length} DEPTS`;
    }

    departmentNames.forEach((department, index) => {

        const card =
            document.createElement("button");

        card.type = "button";
        card.className = "department-card";
        card.style.backgroundColor = departmentColorMap.get(department);
        card.style.color = "#263445";

        card.innerHTML = `
            <span class="department-name">
                ${window.DekkoLanguage?.translateDepartment(department) || department}
            </span>
            <span class="department-count">
                ${window.DekkoLanguage?.get?.() === "bn"
                    ? `${toBanglaDigits(departments[department].length)} জন কর্মী`
                    : `${departments[department].length} Employees`}
            </span>
        `;

        card.onclick = function(event) {
            event.preventDefault();
            event.stopPropagation();

            searchInput.value = "";

            departmentPageTitle.textContent = window.DekkoLanguage?.translateDepartment(department) || department;

            departmentCards.style.display = "none";
            departmentEmployeeList.innerHTML = "";
            departmentEmployeeList.style.display = "flex";

            const selectedEmployees = [...departments[department]].sort((a, b) => {
                const rankA = DESIGNATION_RANK.get(normalizeDesignation(a.designation))
                    ?? DESIGNATION_ORDER.length;
                const rankB = DESIGNATION_RANK.get(normalizeDesignation(b.designation))
                    ?? DESIGNATION_ORDER.length;
                return rankA - rankB ||
                    String(a.employee_name || "").localeCompare(
                        String(b.employee_name || "")
                    );
            });

            selectedEmployees.forEach((employee) => {
                const div = document.createElement("div");
                div.className = "employee-card";

                div.innerHTML = `
                    <div class="employee-card-top">
                        ${getPhoto(employee)}
                        <div class="employee-card-info">
                            <h3>${getEmployeeDisplayName(employee)}</h3>
                            <p>${window.DekkoLanguage?.translateDesignation(employee.designation || "-") || employee.designation || "-"}</p>
                            <span>${employee.employee_no || "-"}</span>
                        </div>
                    </div>
                    <div class="employee-card-actions">

                        <button class="favorite-button" type="button">
                            ${isFavorite(employee) ? "❤️" : "♡"}
                        </button>

                        <button class="view-button" type="button">
                            View Details
                        </button>

                    </div>
                `;

                div.querySelector(".view-button").addEventListener(
                    "click",
                    function() {
                        showDetails(employee, "department");
                    }
                );

                div.querySelector(".favorite-button")
                    .addEventListener(
                        "click",
                        function() {
                            toggleFavorite(employee);
                            this.textContent =
                                isFavorite(employee) ? "❤️" : "♡";
                        }
                    );

                departmentEmployeeList.appendChild(div);
            });

            listPage.style.display = "none";
            departmentPage.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        };

        departmentCards.appendChild(card);
    });

    departmentSection.style.display =
        departmentNames.length ? "block" : "none";
}


// Refresh Head Office dashboard counts and department cards immediately on language change.
document.addEventListener("dekko:languagechange", () => {
    if (currentEmployeeSource !== "headoffice") return;

    const isBangla = window.DekkoLanguage?.get?.() === "bn";
    const staffKicker = document.querySelector(
        "#allEmployeesButton .dashboard-kicker"
    );

    if (staffKicker) {
        staffKicker.textContent = isBangla
            ? `${toBanglaDigits(employees.length)} জন কর্মী`
            : `${employees.length} STAFF`;
    }

    showDepartmentCards();
});


async function updateFavoriteDashboardCount() {
    const headOffice = JSON.parse(
        localStorage.getItem(favoriteStorageKey("headoffice")) || "[]"
    );
    const factory = JSON.parse(
        localStorage.getItem(favoriteStorageKey("factory")) || "[]"
    );
    const kicker = document.querySelector(
        "#favoriteEmployeesButton .dashboard-kicker"
    );
    if (kicker) {
        kicker.textContent = `${headOffice.length + factory.length} SAVED`;
    }
}

async function showFavoriteEmployees() {
    updateFavoriteDashboardCount();

    favoriteEmployeeList.innerHTML = "<p>Loading favorite employees...</p>";

    const sources = [
        { key: "headoffice", title: "❤️ Favorite Employees (Head Office)", view: "employee_directory_public" },
        { key: "factory", title: "❤️ Favorite Employees (Factory)", view: "employee_directory_factory_public" }
    ];

    favoriteEmployeeList.innerHTML = "";

    for (const source of sources) {
        const section = document.createElement("section");
        section.className = "favorite-source-section";

        const heading = document.createElement("h2");
        heading.textContent = source.title;

        const list = document.createElement("div");
        list.className = "favorite-source-list";

        section.appendChild(heading);
        section.appendChild(list);
        favoriteEmployeeList.appendChild(section);

        try {
            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/${source.view}?select=*`,
                {
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization": `Bearer ${SUPABASE_KEY}`
                    }
                }
            );
            if (!response.ok) {
                throw new Error("Supabase error: " + response.status);
            }

            const sourceEmployees = await response.json();
            const ids = JSON.parse(
                localStorage.getItem(favoriteStorageKey(source.key)) || "[]"
            ).map(String);
            const favorites = sourceEmployees.filter(employee =>
                ids.includes(String(employee.employee_no))
            );

            if (!favorites.length) {
                list.innerHTML = "<p>No favorite employees found.</p>";
                continue;
            }

            favorites.forEach(function(employee) {
                const div = document.createElement("div");
                div.className = "employee-card";
                div.innerHTML = `
                    <div class="employee-card-top">
                        ${getPhoto(employee)}
                        <div class="employee-card-info">
                            <h3>${getEmployeeDisplayName(employee)}</h3>
                            <p>${window.DekkoLanguage?.translateDesignation(employee.designation || "-") || employee.designation || "-"}</p>
                            <span>${employee.employee_no || "-"}</span>
                        </div>
                    </div>
                    <div class="employee-card-actions">
                        <button class="favorite-button" type="button">❤️</button>
                        <button class="view-button" type="button">View Details</button>
                    </div>`;

                div.querySelector(".favorite-button").addEventListener("click", async function() {
                    currentEmployeeSource = source.key;
                    favoriteEmployees = JSON.parse(
                        localStorage.getItem(favoriteStorageKey(source.key)) || "[]"
                    ).map(String);
                    await toggleFavorite(employee, source.key);
                    await showFavoriteEmployees();
                });

                div.querySelector(".view-button").addEventListener("click", function() {
                    currentEmployeeSource = source.key;
                    favoriteEmployees = JSON.parse(
                        localStorage.getItem(favoriteStorageKey(source.key)) || "[]"
                    ).map(String);
                    employees = sourceEmployees;
                    showDetails(employee, "favorite");
                });

                list.appendChild(div);
            });
        } catch (error) {
            console.error("Favorite list load failed:", source.key, error);
            list.innerHTML = "<p>এই তালিকা লোড করা যায়নি। আবার চেষ্টা করুন।</p>";
        }
    }
}


document.addEventListener("dekko:languagechange", () => {
    if (favoritePage && favoritePage.style.display !== "none") {
        showFavoriteEmployees();
    }
});

function showEmployees(list, targetList = employeeList) {

    const sortedList = [...list].sort((a, b) => {

        const rankA =
            DESIGNATION_RANK.has(
                normalizeDesignation(a.designation)
            )
                ? DESIGNATION_RANK.get(
                    normalizeDesignation(a.designation)
                )
                : DESIGNATION_ORDER.length;

        const rankB =
            DESIGNATION_RANK.has(
                normalizeDesignation(b.designation)
            )
                ? DESIGNATION_RANK.get(
                    normalizeDesignation(b.designation)
                )
                : DESIGNATION_ORDER.length;

        if (rankA !== rankB) {
            return rankA - rankB;
        }

        return String(a.employee_name || "")
            .localeCompare(
                String(b.employee_name || "")
            );
    });

    targetList.innerHTML = "";


    if (targetList === employeeList) {
        resultCount.textContent =
            `${list.length} employee${list.length === 1 ? "" : "s"} found`;
    }


    if (list.length === 0) {

        targetList.innerHTML =
            "<p>No employees found.</p>";

        return;

    }


    sortedList.forEach((employee) => {

        const div =
            document.createElement("div");


        div.className =
            "employee-card";


        div.innerHTML = `

            <div class="employee-card-top">

                ${getPhoto(employee)}

                <div class="employee-card-info">

                    <h3>
                        ${getEmployeeDisplayName(employee)}
                    </h3>

                    <p>
                        ${window.DekkoLanguage?.translateDesignation(employee.designation || "-") || employee.designation || "-"}
                    </p>

                    <span>
                        ${employee.employee_no || "-"}
                    </span>

                </div>

            </div>


            <div class="employee-card-actions">

                <button class="favorite-button" type="button">

                    ${isFavorite(employee) ? "❤️" : "♡"}

                </button>

                <button class="view-button" type="button">

                    View Details

                </button>

            </div>

        `;


        div.querySelector(".view-button")
            .addEventListener(
                "click",
                function() {

                    showDetails(employee, "allEmployees");

                }
            );


        div.querySelector(".favorite-button")
            .addEventListener(
                "click",
                function() {
                    toggleFavorite(employee);
                    this.textContent =
                        isFavorite(employee) ? "❤️" : "♡";
                }
            );

        targetList.appendChild(div);

    });

}


/* =========================
   EMPLOYEE DETAILS
========================= */


let privateDetailsRequestId = 0;

async function loadPrivateEmployeeDetails(employeeNo) {
    const requestId = ++privateDetailsRequestId;

    const fields = {
        personal_no: "privatePersonalNo",
        date_of_birth: "privateDateOfBirth",
        nid: "privateNid",
        tin_no: "privateTinNo"
    };

    Object.values(fields).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "-";
    });

    if (!accessToken || !employeeNo) return;

    try {
        const source = employeeDetails.dataset.source === "factory"
            ? "factory"
            : "headoffice";

        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/admin-employee-private`,
            {
                method: "POST",
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    source,
                    employee_no: String(employeeNo)
                })
            }
        );

        if (!response.ok || requestId !== privateDetailsRequestId) return;

        const result = await response.json();
        const record = result.employee;

        if (
            !result.success ||
            !record ||
            String(record.employee_no) !== String(employeeNo) ||
            String(employeeDetails.dataset.employeeNo) !== String(employeeNo)
        ) return;

        Object.entries(fields).forEach(([field, id]) => {
            const el = document.getElementById(id);
            if (el) {
                const value = record[field] || "-";
                if (field === "date_of_birth" && value !== "-") {
                    const parts = String(value).slice(0, 10).split("-");
                    const formatted = parts.length === 3
                        ? `${parts[2]}-${parts[1]}-${parts[0]}`
                        : value;
                    el.textContent = toBanglaDigits(formatted);
                } else {
                    el.textContent = toBanglaDigits(value);
                }
            }
        });
    } catch (error) {
        console.error("Unable to load private employee details.");
    }
}

let salarySummaryRequestId = 0;

async function loadEmployeeSalarySummary(employeeNo) {
    const requestId = ++salarySummaryRequestId;
    const summary = document.getElementById("employeeSalarySummary");
    if (!summary) return;

    summary.hidden = true;
    ["employeeSalaryTotal", "employeeSalaryBank", "employeeSalaryCash"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "-";
    });

    const monthElement = document.getElementById("employeeSalaryMonth");
    if (monthElement) monthElement.textContent = "";

    if (!accessToken || !employeeNo) return;

    try {
        if (!(await verifyEmployeeAdminAccess())) return;

        if (
            requestId !== salarySummaryRequestId ||
            String(employeeDetails.dataset.employeeNo) !== String(employeeNo)
        ) return;

        const params = new URLSearchParams({
            select: "salary_month,payable_salary,payment_method,others_allowance",
            employee_no: "eq." + employeeNo,
            order: "salary_month.desc"
        });

        const response = await fetch(
            SUPABASE_URL + "/rest/v1/" +
                (employeeDetails.dataset.source === "factory"
                    ? "salary_records_factory"
                    : "salary_records_head_office") + "?" + params.toString(),
            {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            }
        );

        if (!response.ok) throw new Error("বেতনের সারসংক্ষেপ লোড করা যায়নি।");

        const rows = await response.json();

        if (
            requestId !== salarySummaryRequestId ||
            String(employeeDetails.dataset.employeeNo) !== String(employeeNo)
        ) return;

        const latestSalaryMonth = rows.length ? rows[0].salary_month : null;
        const latestMonthRows = latestSalaryMonth
            ? rows.filter(record => record.salary_month === latestSalaryMonth)
            : [];

        let total = 0;
        let bank = 0;
        let cash = 0;
        let otherAllowance = 0;

        latestMonthRows.forEach(record => {
            const allowance = Number(record.others_allowance || 0);
            if (Number.isFinite(allowance) && allowance > 0) {
                otherAllowance += allowance;
            }

            const amount = Number(record.payable_salary || 0);
            if (!Number.isFinite(amount) || amount < 0) return;

            total += amount;
            const method = String(record.payment_method || "").toUpperCase();
            if (method === "BANK") bank += amount;
            if (method === "CASH") cash += amount;
        });

        const format = amount => {
            const formatted = "৳ " + amount.toLocaleString("en-BD", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            return window.DekkoLanguage?.get?.() === "bn"
                ? toBanglaDigits(formatted)
                : formatted;
        };

        document.getElementById("employeeSalaryTotal").textContent = format(total);
        document.getElementById("employeeSalaryBank").textContent = format(bank);
        document.getElementById("employeeSalaryCash").textContent = format(cash);

        const otherAllowanceRow = document.getElementById("employeeSalaryOtherAllowanceRow");
        const otherAllowanceElement = document.getElementById("employeeSalaryOtherAllowance");
        if (otherAllowanceRow && otherAllowanceElement) {
            otherAllowanceRow.hidden = otherAllowance <= 0;
            otherAllowanceElement.textContent = format(otherAllowance);
        }

        if (monthElement && latestSalaryMonth) {
            const parts = String(latestSalaryMonth).split("-");
            const isBangla = window.DekkoLanguage?.get?.() === "bn";
            const monthValue = parts.length === 2
                ? parts[1] + "-" + parts[0]
                : latestSalaryMonth;

            monthElement.textContent =
                (isBangla ? "বেতনের মাস: " : "Salary Month: ") +
                (isBangla ? toBanglaDigits(monthValue) : monthValue);
        }

        summary.hidden = false;
    } catch (error) {
        console.error("Unable to load employee salary summary:", error);
    }
}

async function setupDetailsEdit(employee, source, previousPage) {
    const employeeNo = String(employee.employee_no || "");
    const adminUid = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";
    const employeeView = source === "factory"
        ? "employee_directory_factory_public"
        : "employee_directory_public";

    if (!employeeNo || !accessToken) return;

    const isCurrentEmployee = () =>
        String(employeeDetails.dataset.employeeNo) === employeeNo &&
        employeeDetails.dataset.source === source;

    async function verifyAdmin() {
        if (!accessToken) return false;
        const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
            headers: {
                apikey: SUPABASE_KEY,
                Authorization: "Bearer " + accessToken
            }
        });
        if (!response.ok) return false;
        const user = await response.json();
        return user.id === adminUid;
    }

    try {
        if (!(await verifyEmployeeManagementAccess()) || !isCurrentEmployee()) return;
        const isAdmin = await verifyEmployeeAdminAccess();

        const params = new URLSearchParams({
            select: "employee_no,employee_name,employee_name_bangla,designation,company,department,phone_official,email_official,pabx_number,blood_group,joining_date,birthday_text",
            employee_no: "eq." + employeeNo,
            limit: "1"
        });
        const response = await fetch(
            SUPABASE_URL + "/rest/v1/" + employeeView + "?" + params.toString(),
            {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            }
        );
        if (!response.ok) throw new Error("Employee information could not be loaded.");
        const rows = await response.json();
        let record = rows[0];
        if (!record || !isCurrentEmployee()) return;

        if (isAdmin) {
            const privateResponse = await fetch(
                SUPABASE_URL + "/functions/v1/admin-employee-private",
                {
                    method: "POST",
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: "Bearer " + accessToken,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        source,
                        employee_no: employeeNo
                    })
                }
            );
            const privateResult = await privateResponse.json();
            if (!privateResponse.ok || !privateResult.success || !privateResult.employee) {
                throw new Error(privateResult.error || "Private employee details could not be loaded.");
            }
            record = { ...record, ...privateResult.employee };
        }

        if (!isCurrentEmployee()) return;

        const wrapper = document.createElement("section");
        wrapper.className = "details-edit-wrapper";

        const toolbar = document.createElement("div");
        toolbar.className = "details-edit-toolbar";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "details-edit-button";
        editButton.textContent = "✎ Edit Employee";
        editButton.hidden = employeeAccessRole === "viewer";

        const standalonePage = Boolean(
            document.body.dataset.employeeStandaloneSource
        );
        let deleteButton = null;
        toolbar.appendChild(editButton);
        if (!standalonePage && isAdmin) {
            deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "details-delete-button";
            deleteButton.textContent = "Delete Employee";
            toolbar.appendChild(deleteButton);
            if (previousPage === "adminEdit") deleteButton.hidden = true;
        }

        const form = document.createElement("form");
        form.className = "details-edit-form";
        form.hidden = true;

        const heading = document.createElement("h3");
        heading.textContent = "Edit Employee Information";
        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        form.appendChild(heading);

        const fields = [
            ["employee_name", isBangla ? "কর্মচারীর নাম" : "Employee Name", "text"],
            ["designation", isBangla ? "পদবি" : "Designation", "text"],
            ["company", "Company", "text"],
            ["department", isBangla ? "বিভাগ" : "Department", "text"],
            ["phone_official", "Official No.", "text"],
            ["personal_no", "Personal No.", "text"],
            ["email_official", "Email Address", "email"],
            ["pabx_number", "PABX No.", "text"],
            ["blood_group", "Blood Group", "text"],
            ["joining_date", isBangla ? "যোগদানের তারিখ" : "Joining Date", "date"],
            ["birthday_text", "Birthday", "text"],
            ["date_of_birth", "Date of Birth", "date"],
            ["nid", "NID No.", "text"],
            ["tin_no", "TIN No.", "text"],
            ["bank_name", isBangla ? "ব্যাংকের নাম" : "Bank Name", "text"],
            ["account_no", isBangla ? "অ্যাকাউন্ট নম্বর" : "Account Number", "text"]
        ];

        const privateFields = new Set([
            "personal_no", "date_of_birth", "nid", "tin_no", "bank_name", "account_no"
        ]);
        const inputs = {};

        fields.forEach(([key, labelText, type]) => {
            const label = document.createElement("label");
            label.className = "details-edit-field";
            label.textContent = labelText;

            const input = document.createElement("input");
            input.type = type;
            input.name = key;
            input.value = !isAdmin && privateFields.has(key)
                ? ""
                : (record[key] == null ? "" : String(record[key]));
            if (!isAdmin && privateFields.has(key)) input.readOnly = true;

            if (type === "date" && input.value) {
                input.value = input.value.slice(0, 10);
            }

            if (key === "employee_name") input.required = true;

            label.appendChild(input);
            form.appendChild(label);
            inputs[key] = input;
        });

        const employeeId = document.createElement("p");
        employeeId.className = "details-edit-employee-id";
        employeeId.textContent = "Employee ID: " + employeeNo + " (cannot be changed)";
        form.appendChild(employeeId);

        const status = document.createElement("p");
        status.className = "details-edit-status";
        form.appendChild(status);

        const actions = document.createElement("div");
        actions.className = "details-edit-actions";

        const saveButton = document.createElement("button");
        saveButton.type = "submit";
        saveButton.textContent = "Update Employee";

        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.textContent = "Cancel";
        cancelButton.className = "details-edit-cancel";

        actions.append(saveButton, cancelButton);
        form.appendChild(actions);
        wrapper.append(toolbar, form);
        employeeDetails.appendChild(wrapper);

        editButton.addEventListener("click", () => {
            form.hidden = false;
            toolbar.hidden = true;
        });

        cancelButton.addEventListener("click", () => {
            form.hidden = true;
            toolbar.hidden = false;
            status.textContent = "";
        });

        if (deleteButton) deleteButton.addEventListener("click", async () => {
            if (deleteButton.disabled || !isCurrentEmployee()) return;

            const employeeName =
                record.employee_name || employee.employee_name || "this employee";

            const confirmed = window.confirm(
                `Permanently delete ${employeeName} (ID: ${employeeNo}) from ` +
                `${source === "factory" ? "কারখানা" : "প্রধান কার্যালয়"}?\n\n` +
                "This action cannot be undone."
            );

            if (!confirmed) return;

            deleteButton.disabled = true;
            deleteButton.textContent = "Deleting...";

            try {
                if (!(await verifyAdmin())) {
                    throw new Error("Administrator login is required.");
                }

                if (!isCurrentEmployee()) {
                    throw new Error("Employee details changed. Please try again.");
                }

                const deleteResponse = await fetch(
                    SUPABASE_URL + "/functions/v1/admin-employee-delete",
                    {
                        method: "POST",
                        headers: {
                            apikey: SUPABASE_KEY,
                            Authorization: "Bearer " + accessToken,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            source,
                            employee_no: employeeNo
                        })
                    }
                );

                const deleteResult = await deleteResponse.json();

                if (!deleteResponse.ok || !deleteResult.success) {
                    throw new Error(
                        deleteResult.error || "Employee could not be deleted."
                    );
                }

                employees = employees.filter(
                    item => String(item.employee_no) !== employeeNo
                );

                currentEmployeeSource = source;
                await loadEmployees(source);
                backButton.click();

            } catch (error) {
                console.error("Employee delete error:", error);
                alert("Employee could not be deleted:\n\n" + error.message);
            } finally {
                deleteButton.disabled = false;
                deleteButton.textContent = "Delete Employee";
            }
        });

        form.addEventListener("submit", async event => {
            event.preventDefault();
            if (saveButton.disabled || !isCurrentEmployee()) return;

            saveButton.disabled = true;
            saveButton.textContent = "Updating...";
            status.textContent = "Verifying employee management access...";

            try {
                if (!(await verifyEmployeeManagementAccess())) {
                    throw new Error("Authorized Employee Management account required.");
                }
                if (employeeAccessRole === "viewer") {
                    throw new Error("Viewer accounts cannot edit employee information.");
                }
                if (!isCurrentEmployee()) return;

                const canEditPrivateFields = await verifyEmployeeAdminAccess();
                const payload = {};
                fields.forEach(([key, labelText, type]) => {
                    if (!canEditPrivateFields && privateFields.has(key)) return;
                    const value = inputs[key].value.trim();
                    payload[key] = type === "date" ? (value || null) : value;
                });

                if (!payload.employee_name) {
                    throw new Error("Employee Name is required.");
                }

                const updateResponse = await fetch(
                    SUPABASE_URL + "/functions/v1/admin-employee-save",
                    {
                        method: "POST",
                        headers: {
                            apikey: SUPABASE_KEY,
                            Authorization: "Bearer " + accessToken,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            action: "update",
                            source,
                            employee_no: employeeNo,
                            employee: payload
                        })
                    }
                );

                const updateResult = await updateResponse.json();

                if (!updateResponse.ok || !updateResult.success || !updateResult.employee) {
                    throw new Error(
                        updateResult.error || "Employee update failed."
                    );
                }

                const updatedEmployee = updateResult.employee;

                if (previousPage === "adminEdit") editExistingEmployeeCache[source] = null;
                currentEmployeeSource = source;
                showDetails(
                    { ...employee, ...updatedEmployee },
                    previousPage
                );
            } catch (error) {
                console.error("Employee details update error:", error);
                status.textContent = "Update failed: " + error.message;
                alert("Employee could not be updated:\n\n" + error.message);
            } finally {
                saveButton.disabled = false;
                saveButton.textContent = "Update Employee";
            }
        });
    } catch (error) {
        console.error("Unable to prepare employee edit form:", error);
    }
}

let detailsPreviousPage = "list";
let detailsPreviousScrollY = 0;
let activeDetailsEmployee = null;

document.addEventListener("dekko:languagechange", () => {
    if (!activeDetailsEmployee || detailsPage.style.display === "none") return;
    const name = employeeDetails.querySelector(".profile-card h2");
    if (name) name.textContent = getEmployeeDisplayName(activeDetailsEmployee);
});

function showDetails(employee, previousPage = "list") {
    activeDetailsEmployee = employee;
    detailsPreviousPage = previousPage;
    if (previousPage === "allEmployees") detailsPreviousScrollY = window.scrollY;

    listPage.style.display =
        "none";

    allEmployeesPage.style.display =
        "none";

    departmentPage.style.display =
        "none";

    favoritePage.style.display =
        "none";


    detailsPage.style.display =
        "block";

    employeeDetails.dataset.employeeNo = String(employee.employee_no || "");
    employeeDetails.dataset.source = currentEmployeeSource === "factory" ? "factory" : "headoffice";


    employeeDetails.innerHTML = `

        <div class="profile-card">

            <div class="profile-photo">

                ${getPhoto(employee)}

            </div>


            <h2>

                ${getEmployeeDisplayName(employee)}

            </h2>


            <p class="profile-designation">

                ${window.DekkoLanguage?.translateDesignation(employee.designation || "-") || employee.designation || "-"}

            </p>


            <p class="profile-company">

                ${employee.company || "-"}

            </p>

        </div>


        <div class="details-card">

            <div class="detail-row">
                <span>Employee ID</span>
                <strong>${employee.employee_no || "-"}</strong>
            </div>

            <div class="detail-row">
                <span>Department</span>
                <strong>${window.DekkoLanguage?.translateDepartment(employee.department || "-") || employee.department || "-"}</strong>
            </div>

            <div class="detail-row">
                <span>Official No.</span>
                <strong>${toBanglaDigits(employee.phone_official || "-")}</strong>
            </div>

            <div class="detail-row">
                <span>Personal No.</span>
                <strong><span id="privatePersonalNo">-</span></strong>
            </div>

            <div class="detail-row">
                <span>Email Address</span>
                <strong>${employee.email_official || "-"}</strong>
            </div>

            <div class="detail-row">
                <span>PABX No.</span>
                <strong>${toBanglaDigits(employee.pabx_number || "-")}</strong>
            </div>

            <div class="detail-row">
                <span>Blood Group</span>
                <strong>${employee.blood_group || "-"}</strong>
            </div>

            <div class="detail-row">
                <span>Joining Date</span>
                <strong>${toBanglaDigits(employee.joining_date ? String(employee.joining_date).slice(8, 10) + "-" + String(employee.joining_date).slice(5, 7) + "-" + String(employee.joining_date).slice(0, 4) : "-")}</strong>
            </div>

            <div class="detail-row">
                <span>Service Duration</span>
                <strong>${(() => {
                    const raw = employee.joining_date;
                    if (!raw) return "-";

                    const parts = String(raw).slice(0, 10).split("-").map(Number);
                    if (parts.length !== 3 || parts.some(n => !n)) return "-";

                    const start = new Date(parts[0], parts[1] - 1, parts[2]);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    if (start > today) return "-";

                    let years = today.getFullYear() - start.getFullYear();
                    let months = today.getMonth() - start.getMonth();
                    let days = today.getDate() - start.getDate();

                    if (days < 0) {
                        months--;
                        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
                    }

                    if (months < 0) {
                        years--;
                        months += 12;
                    }

                    if (window.DekkoLanguage?.get?.() === "bn") {
                        return toBanglaDigits(years) + " বছর, " +
                            toBanglaDigits(months) + " মাস, " +
                            toBanglaDigits(days) + " দিন";
                    }
                    return years + " Years, " + months + " Months, " + days + " Days";
                })()}</strong>
            </div>

            <div class="detail-row">
                <span>Date of Birth</span>
                <strong><span id="privateDateOfBirth">-</span></strong>
            </div>

            <div class="detail-row">
                <span>NID No.</span>
                <strong><span id="privateNid">-</span></strong>
            </div>

            <div class="detail-row">
                <span>TIN No.</span>
                <strong><span id="privateTinNo">-</span></strong>
            </div>

            <div class="detail-row qr-code-row">
                <span>QR Code</span>
                <div id="employeeQRCode"></div>
            </div>

        </div>

        <div id="employeeSalarySummary" class="details-card employee-salary-summary" hidden>
            <h3>Salary Summary</h3>
            <div class="detail-row"><span>${window.DekkoLanguage?.get?.() === "bn" ? "মোট বেতন" : "Total Salary"}</span><strong id="employeeSalaryTotal">-</strong></div>
            <div class="detail-row"><span>${window.DekkoLanguage?.get?.() === "bn" ? "ব্যাংক" : "Bank"}</span><strong id="employeeSalaryBank">-</strong></div>
            <div class="detail-row"><span>${window.DekkoLanguage?.get?.() === "bn" ? "নগদ" : "Cash"}</span><strong id="employeeSalaryCash">-</strong></div>
            <div class="detail-row" id="employeeSalaryOtherAllowanceRow" hidden><span>${window.DekkoLanguage?.get?.() === "bn" ? "অন্যান্য ভাতা" : "Other Allowance"}</span><strong id="employeeSalaryOtherAllowance">-</strong></div>
            <p id="employeeSalaryMonth"></p>
        </div>
    `;

    const qrContainer = document.getElementById("employeeQRCode");

    if (qrContainer && employee.employee_no) {
        const qrUrl =
            "https://www.dekkolegacy.com/employees/" +
            encodeURIComponent(employee.employee_no);

        const img = document.createElement("img");
        img.src =
            "https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=" +
            encodeURIComponent(qrUrl);
        img.width = 130;
        img.height = 130;
        img.alt = "QR Code";

        qrContainer.innerHTML = "";
        qrContainer.appendChild(img);
    }

    loadPrivateEmployeeDetails(employee.employee_no);
    loadEmployeeSalarySummary(employee.employee_no);
    setupDetailsEdit(employee, employeeDetails.dataset.source, previousPage);
}


/* =========================
   EMPLOYEE SELECT
========================= */


const employeeSearchInput = document.getElementById("employeeSearchInput");
const employeeSearchButton = document.getElementById("employeeSearchButton");
const employeeSearchSuggestions = document.getElementById("employeeSearchSuggestions");

function getPhotoEmployeeMatches(query) {
    const q = query.trim().toLocaleLowerCase();
    if (!q) return [];

    return Array.from(employeeSelect.options).filter(option => {
        if (!option.value) return false;
        const id = String(option.dataset.employeeNo || "").toLocaleLowerCase();
        const name = String(option.dataset.employeeName || "").toLocaleLowerCase();
        return id.includes(q) || name.includes(q);
    }).slice(0, 15);
}

function selectPhotoEmployee(option) {
    if (!option) return;

    employeeSelect.value = option.value;
    employeeSearchInput.value =
        `${option.dataset.employeeNo} - ${option.dataset.employeeName || ""}`;
    employeeSearchSuggestions.replaceChildren();
    employeeSearchSuggestions.hidden = true;
    uploadStatus.textContent = "Selected: " + option.textContent;
}

function renderPhotoEmployeeSuggestions() {
    const query = employeeSearchInput.value.trim();
    employeeSelect.value = "";
    employeeSearchSuggestions.replaceChildren();

    if (!query) {
        employeeSearchSuggestions.hidden = true;
        return;
    }

    const matches = getPhotoEmployeeMatches(query);

    if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "employee-search-empty";
        empty.textContent = "No matching employee found.";
        employeeSearchSuggestions.appendChild(empty);
    } else {
        matches.forEach(option => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "employee-search-suggestion";
            button.textContent = option.textContent;
            button.addEventListener("click", () => selectPhotoEmployee(option));
            employeeSearchSuggestions.appendChild(button);
        });
    }

    employeeSearchSuggestions.hidden = false;
}

employeeSearchInput?.addEventListener("input", renderPhotoEmployeeSuggestions);

employeeSearchButton?.addEventListener("click", () => {
    const query = employeeSearchInput.value.trim();

    if (!query) {
        uploadStatus.textContent = "Please enter an employee name or ID.";
        employeeSearchInput.focus();
        return;
    }

    const matches = getPhotoEmployeeMatches(query);

    if (matches.length === 1) {
        selectPhotoEmployee(matches[0]);
    } else {
        renderPhotoEmployeeSuggestions();
        uploadStatus.textContent = matches.length
            ? "Select an employee from the suggestions."
            : "No matching employee found. Try another name or ID.";
    }
});

employeeSearchInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        employeeSearchButton?.click();
    }
});

let photoEmployeeSelectRequest = 0;

async function loadEmployeeSelect() {
    const requestId = ++photoEmployeeSelectRequest;

    employeeSelect.replaceChildren(new Option("Select employee", ""));

    try {
        const allSources = [
            { key: "headoffice", label: "Head Office", view: "employee_directory_public" },
            { key: "factory", label: "Factory", view: "employee_directory_factory_public" }
        ];
        const standaloneSource = document.body.dataset.employeeStandaloneSource;
        const sources = standaloneSource
            ? allSources.filter(source => source.key === standaloneSource)
            : allSources;

        const results = await Promise.all(sources.map(async source => {
            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/${source.view}?select=employee_no,employee_name,employee_name_bangla&order=employee_name.asc`,
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: `Bearer ${SUPABASE_KEY}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`${source.label} employee list failed (${response.status}).`);
            }

            return { source, list: await response.json() };
        }));

        if (requestId !== photoEmployeeSelectRequest) return;

        const addedEmployees = new Set();

        results.forEach(({ source, list }) => {
            list.forEach(employee => {
                if (employee.employee_no == null) return;

                const employeeKey = `${source.key}::${employee.employee_no}`;
                if (addedEmployees.has(employeeKey)) return;

                addedEmployees.add(employeeKey);

                const option = document.createElement("option");
                option.value = employeeKey;
                option.dataset.source = source.key;
                option.dataset.employeeNo = String(employee.employee_no);
                option.dataset.employeeName = String(employee.employee_name || "");
                option.textContent =
                    `${source.label} — ${employee.employee_no} - ${employee.employee_name || ""}`;

                employeeSelect.appendChild(option);
            });
        });

        renderPhotoEmployeeSuggestions();
    } catch (error) {
        if (requestId !== photoEmployeeSelectRequest) return;

        console.error("Photo employee list error:", error);
        uploadStatus.textContent = "Employee list could not load: " + error.message;
    }
}


/* =========================
   ADMIN BUTTON
========================= */


/* =========================
   EDIT EXISTING EMPLOYEE
========================= */


const editExistingEmployeeSource =
    document.getElementById("editExistingEmployeeSource");
const employeeStandaloneSource =
    document.body.dataset.employeeStandaloneSource || "";

if (employeeStandaloneSource && editExistingEmployeeSource) {
    editExistingEmployeeSource.value = employeeStandaloneSource;
    editExistingEmployeeSource.disabled = true;
}
const editExistingEmployeeInput =
    document.getElementById("editExistingEmployeeInput");
const editExistingEmployeeSearch =
    document.getElementById("editExistingEmployeeSearch");
const editExistingEmployeeSuggestions =
    document.getElementById("editExistingEmployeeSuggestions");
const editExistingEmployeeOpen =
    document.getElementById("editExistingEmployeeOpen");
const editExistingEmployeeStatus =
    document.getElementById("editExistingEmployeeStatus");

let editExistingEmployeeCache = {
    headoffice: null,
    factory: null
};
let editExistingEmployeeMatches = [];
let editExistingEmployeeSelected = null;
let editExistingEmployeeRequest = 0;

function resetExistingEmployeeSearch() {
    editExistingEmployeeRequest++;
    editExistingEmployeeMatches = [];
    editExistingEmployeeSelected = null;
    editExistingEmployeeInput.value = "";
    editExistingEmployeeSuggestions.replaceChildren();
    editExistingEmployeeSuggestions.hidden = true;
    editExistingEmployeeOpen.disabled = true;
    editExistingEmployeeStatus.textContent = "";
}

editExistingEmployeeSource?.addEventListener("change", resetExistingEmployeeSearch);

async function loadExistingEmployeeList(source) {
    if (editExistingEmployeeCache[source]) {
        return editExistingEmployeeCache[source];
    }

    const viewName = source === "factory"
        ? "employee_directory_factory_public"
        : "employee_directory_public";

    const response = await fetch(
        `${SUPABASE_URL}/rest/v1/${viewName}?select=*`,
        {
            headers: {
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${SUPABASE_KEY}`
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Employee list could not load (${response.status}).`);
    }

    editExistingEmployeeCache[source] = await response.json();
    return editExistingEmployeeCache[source];
}

function selectExistingEmployee(employee) {
    editExistingEmployeeSelected = employee;
    editExistingEmployeeInput.value =
        `${employee.employee_no || "-"} - ${getEmployeeDisplayName(employee)}`;

    editExistingEmployeeSuggestions.replaceChildren();
    editExistingEmployeeSuggestions.hidden = true;
    editExistingEmployeeOpen.disabled = false;
    editExistingEmployeeStatus.textContent =
        "Selected: " + editExistingEmployeeInput.value;
}

async function searchExistingEmployee() {
    const requestId = ++editExistingEmployeeRequest;
    const source = employeeStandaloneSource || editExistingEmployeeSource.value;
    const query = editExistingEmployeeInput.value.trim().toLocaleLowerCase();

    editExistingEmployeeSelected = null;
    editExistingEmployeeOpen.disabled = true;

    if (!query) {
        editExistingEmployeeMatches = [];
        editExistingEmployeeSuggestions.replaceChildren();
        editExistingEmployeeSuggestions.hidden = true;
        editExistingEmployeeStatus.textContent = "";
        return;
    }

    editExistingEmployeeStatus.textContent = "Searching employees...";

    try {
        const employees = await loadExistingEmployeeList(source);

        if (requestId !== editExistingEmployeeRequest) return;

        editExistingEmployeeMatches = employees.filter(employee => {
            const name = `${employee.employee_name || ""} ${employee.employee_name_bangla || ""}`.toLocaleLowerCase();
            const id = String(employee.employee_no || "").toLocaleLowerCase();
            return name.includes(query) || id.includes(query);
        }).slice(0, 15);

        editExistingEmployeeSuggestions.replaceChildren();

        if (!editExistingEmployeeMatches.length) {
            const empty = document.createElement("div");
            empty.className = "employee-search-empty";
            empty.textContent = "No matching employee found.";
            editExistingEmployeeSuggestions.appendChild(empty);
        } else {
            editExistingEmployeeMatches.forEach(employee => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "employee-search-suggestion";
                button.textContent =
                    `${employee.employee_no || "-"} - ${getEmployeeDisplayName(employee)}` +
                    ` (${window.DekkoLanguage?.translateDesignation(employee.designation || "-") || employee.designation || "-"})`;

                button.addEventListener("click", () => {
                    selectExistingEmployee(employee);
                });

                editExistingEmployeeSuggestions.appendChild(button);
            });
        }

        editExistingEmployeeSuggestions.hidden = false;
        editExistingEmployeeStatus.textContent =
            editExistingEmployeeMatches.length
                ? `${editExistingEmployeeMatches.length} matching employee(s) found. Select an employee.`
                : "No matching employee found. Try another name or ID.";
    } catch (error) {
        if (requestId !== editExistingEmployeeRequest) return;
        console.error("Edit employee search error:", error);
        editExistingEmployeeSuggestions.hidden = true;
        editExistingEmployeeStatus.textContent =
            "Search failed: " + error.message;
    }
}

editExistingEmployeeInput?.addEventListener("input", searchExistingEmployee);
editExistingEmployeeSearch?.addEventListener("click", searchExistingEmployee);

editExistingEmployeeInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        if (editExistingEmployeeMatches.length === 1) {
            selectExistingEmployee(editExistingEmployeeMatches[0]);
        }
    }
});

editExistingEmployeeOpen?.addEventListener("click", async () => {
    const employee = editExistingEmployeeSelected;

    if (!employee || !(await verifyEmployeeManagementAccess())) {
        editExistingEmployeeStatus.textContent =
            "Authorized Employee Management account required.";
        return;
    }

    currentEmployeeSource = employeeStandaloneSource || editExistingEmployeeSource.value;
    const editPage = document.getElementById("editExistingEmployeePage");
    if (editPage) editPage.style.display = "none";
    showDetails(employee, "adminEdit");
});


if (adminButton) {
    adminButton.addEventListener("click", function() {
        if (accessToken) {
            logoutButton.click();
            window.scrollTo(0, 0);
            return;
        }

        listPage.style.display = "none";
        detailsPage.style.display = "none";
        loginPage.style.display = "block";
        loginStatus.textContent = "";
    });
}


/* =========================
   LOGIN BACK
========================= */

loginBackButton.addEventListener(
    "click",
    function() {

        loginPage.style.display =
            "none";


        listPage.style.display =
            "block";

    }
);


/* =========================
   RESET PASSWORD
========================= */

updatePasswordButton.addEventListener(
    "click",
    async function() {

        const password = newPassword.value;
        const confirm = confirmPassword.value;

        if (!password || !confirm) {
            resetStatus.textContent =
                "Please enter both password fields.";
            return;
        }

        if (password !== confirm) {
            resetStatus.textContent =
                "Passwords do not match.";
            return;
        }

        resetStatus.textContent =
            "Updating password...";

        try {

            const response = await fetch(
                `${SUPABASE_URL}/auth/v1/user`,
                {
                    method: "PUT",

                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization":
                            "Bearer " + accessToken,
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.msg ||
                    data.error_description ||
                    "Password update failed."
                );
            }

            resetStatus.textContent =
                "Password updated successfully.";

            newPassword.value = "";
            confirmPassword.value = "";

        } catch (error) {

            console.error(error);

            resetStatus.textContent =
                error.message;
        }
    }
);


/* =========================
   FORGOT PASSWORD
========================= */

forgotPasswordButton.addEventListener(
    "click",
    async function() {

        const email = adminEmail.value.trim();

        if (!email) {
            loginStatus.textContent =
                "Please enter your admin email first.";
            return;
        }

        loginStatus.textContent =
            "Sending password reset email...";

        try {

            const response = await fetch(
                `${SUPABASE_URL}/auth/v1/recover`,
                {
                    method: "POST",

                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        redirect_to: window.location.origin +
                            window.location.pathname
                    })
                }
            );

            if (!response.ok) {
                const data = await response.json();
                throw new Error(
                    data.msg ||
                    data.error_description ||
                    "Password reset failed."
                );
            }

            loginStatus.textContent =
                "Password reset email sent. Check your email.";

        } catch (error) {

            console.error(error);

            loginStatus.textContent =
                error.message;
        }
    }
);


const EMPLOYEE_ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";
let employeeAccessRole = null;
let employeeAccessPermissions = {
    salary_access: false,
    holiday_access: false,
    organogram_access: false,
    create_employee_access: false
};

async function getEmployeeAccessRole() {
    if (!accessToken) return null;

    try {
        const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            headers: {
                apikey: SUPABASE_KEY,
                Authorization: "Bearer " + accessToken
            }
        });
        if (!authResponse.ok) return null;

        const user = await authResponse.json();

        const roleResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/app_user_roles?select=role,is_active&user_id=eq.${encodeURIComponent(user.id)}`,
            {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            }
        );
        if (!roleResponse.ok) return null;

        const roles = await roleResponse.json();
        const roleRecord = roles[0];

        if (!roleRecord || roleRecord.is_active !== true) return null;
        if (!["admin", "editor", "viewer"].includes(roleRecord.role)) return null;

        const permissionResponse = await fetch(
            `${SUPABASE_URL}/rest/v1/app_user_permissions?select=salary_access,holiday_access,organogram_access,create_employee_access&user_id=eq.${encodeURIComponent(user.id)}`,
            {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            }
        );
        if (!permissionResponse.ok) return null;

        const permissionRows = await permissionResponse.json();
        const permissions = permissionRows[0];

        if (!permissions) return null;

        if (roleRecord.role === "admin" && user.id !== EMPLOYEE_ADMIN_UID) {
            return null;
        }

        employeeAccessPermissions = {
            salary_access: permissions.salary_access === true,
            holiday_access: permissions.holiday_access === true,
            organogram_access: permissions.organogram_access === true,
            create_employee_access: permissions.create_employee_access === true
        };

        return roleRecord.role;
    } catch (error) {
        console.error("Employee access verification failed:", error);
        return null;
    }
}

async function verifyEmployeeAdminAccess() {
    return (await getEmployeeAccessRole()) === "admin";
}

async function verifyEmployeeManagementAccess() {
    const role = await getEmployeeAccessRole();
    return ["admin", "editor", "viewer"].includes(role);
}

function verifyEmployeePermission(permission) {
    if (employeeAccessRole === "admin") return true;
    return employeeAccessPermissions[permission] === true;
}

function setEmployeeAdminPanelVisible(allowed) {
    const panel = document.getElementById("employeeAddAdminOnly");
    if (panel) panel.style.display = "none";

    const isAdmin = Boolean(allowed && employeeAccessRole === "admin");
    const isEditor = Boolean(allowed && employeeAccessRole === "editor");
    const userManagementButton = document.getElementById("userManagementButton");
    if (userManagementButton) userManagementButton.hidden = !isAdmin;
    const employeeIdCardButton = document.getElementById("employeeIdCardDashboardButton");
    if (employeeIdCardButton) employeeIdCardButton.hidden = !isAdmin;

    if (!isAdmin) {
        const employeeIdCardPage = document.getElementById("employeeIdCardPage");
        if (employeeIdCardPage) employeeIdCardPage.style.display = "none";
    }
    if (!isAdmin) {
        const userManagementPage = document.getElementById("userManagementPage",
        "employeeIdCardPage");
        if (userManagementPage) userManagementPage.style.display = "none";
    }


    const createEmployeeButton = document.getElementById("createNewEmployeeButton");
    if (createEmployeeButton) {
        createEmployeeButton.hidden = !isAdmin &&
            !(isEditor && employeeAccessPermissions.create_employee_access);
    }

    const editMenuButton = document.getElementById("editExistingEmployeeMenuButton");
    if (editMenuButton) editMenuButton.hidden = !isAdmin && !isEditor;

    if (!isAdmin && !isEditor) {
        [
            "addHeadOfficeEmployeePage",
            "addFactoryEmployeePage",
            "employeePhotoUploadPage",
            "editExistingEmployeePage"
        ].forEach(id => {
            const page = document.getElementById(id);
            if (page) page.style.display = "none";
        });
    }
}

/* =========================
   RESTORE SAVED ADMIN SESSION
========================= */


function resetDashboardIdentity() {
    const portal = document.getElementById("corporatePortalLabel");
    const profile = document.getElementById("dashboardAdminProfile");
    const photo = document.getElementById("dashboardAdminPhoto");
    const name = document.getElementById("dashboardAdminName");

    if (portal) portal.style.display = "";
    if (profile) profile.style.display = "none";
    if (photo) photo.innerHTML = "";
    if (name) name.textContent = "";
}

async function loadDashboardAdminProfile() {
    resetDashboardIdentity();
    if (!accessToken) return;

    try {
        const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            headers: {
                "apikey": SUPABASE_KEY,
                "Authorization": "Bearer " + accessToken
            }
        });

        if (!authResponse.ok) return;

        const authUser = await authResponse.json();
        const email = String(authUser.email || "").trim();
        if (!email) return;

        for (const view of [
            "employee_directory_public",
            "employee_directory_factory_public"
        ]) {
            const params = new URLSearchParams({
                select: "employee_no,employee_name,email_official,photo_path",
                email_official: `ilike.${email}`,
                limit: "1"
            });

            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/${view}?${params.toString()}`,
                {
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization": "Bearer " + SUPABASE_KEY
                    }
                }
            );

            if (!response.ok) continue;

            const rows = await response.json();
            if (!Array.isArray(rows) || !rows.length) continue;

            const employee = rows[0];
            if (!employee.employee_name) return;

            const photo = document.getElementById("dashboardAdminPhoto");
            const name = document.getElementById("dashboardAdminName");
            const portal = document.getElementById("corporatePortalLabel");
            const profile = document.getElementById("dashboardAdminProfile");

            if (photo) photo.innerHTML = getPhoto(employee);
            if (name) name.textContent = employee.employee_name;
            if (portal) portal.style.display = "none";
            if (profile) profile.style.display = "inline-flex";
            return;
        }
    } catch (error) {
        console.error("Dashboard profile load failed:", error);
        resetDashboardIdentity();
    }
}

async function restoreSavedAdminSession() {

    const savedSession =
        localStorage.getItem(
            "dekko_admin_session"
        );

    if (!savedSession) return;

    try {

        const session =
            JSON.parse(savedSession);

        if (!session.access_token) {
            employeeAccessRole = null;
            localStorage.removeItem(
                "dekko_admin_session"
            );
            return;
        }

        const response =
            await fetch(
                `${SUPABASE_URL}/auth/v1/user`,
                {
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization":
                            "Bearer " +
                            session.access_token
                    }
                }
            );

        if (!response.ok) {
            employeeAccessRole = null;
            localStorage.removeItem(
                "dekko_admin_session"
            );
            return;
        }

        accessToken = session.access_token;
        employeeAccessRole = await getEmployeeAccessRole();

        if (!employeeAccessRole) {
            employeeAccessRole = null;
            accessToken = null;
            localStorage.removeItem("dekko_admin_session");
            setEmployeeAdminPanelVisible(false);
            return;
        }
        setEmployeeAdminPanelVisible(true);

        loginPage.style.display =
            "none";

        adminPage.style.display = "none";
        listPage.style.display = "block";
        updateDashboardAdminState();
        await loadDashboardAdminProfile();

        uploadStatus.textContent = "";
        loadEmployeeSelect();

        console.log(
            "Saved admin session restored."
        );

    } catch (error) {
            employeeAccessRole = null;

        console.error(
            "Session restore failed:",
            error
        );

        localStorage.removeItem(
            "dekko_admin_session"
        );
    }
}


/* =========================
   CREATE NEW EMPLOYEE NAVIGATION
========================= */
(function setupCreateEmployeeNavigation() {
    const pageIds = [
        "addHeadOfficeEmployeePage",
        "addFactoryEmployeePage",
        "employeePhotoUploadPage",
        "editExistingEmployeePage",
        "employeePabxListPage",
        "employeeIdCardPage",
        "emailSignaturePage",
        "userManagementPage"
    ];

    function hideFeaturePages() {
        pageIds.forEach(id => {
            const page = document.getElementById(id);
            if (page) page.style.display = "none";
        });
    }

    function openFeaturePage(id) {
        if (!accessToken || !employeeAccessRole) return;

        const editorAllowedPages = [
            "addHeadOfficeEmployeePage",
            "addFactoryEmployeePage",
            "employeePhotoUploadPage",
            "editExistingEmployeePage"
        ];

        if (employeeAccessRole === "editor" &&
            (!employeeAccessPermissions.create_employee_access || !editorAllowedPages.includes(id))) return;
        if (employeeAccessRole !== "admin" && employeeAccessRole !== "editor") return;

        hideFeaturePages();
        adminPage.style.display = "none";
        document.getElementById("createEmployeeMenuPage").style.display = "none";
        listPage.style.display = "none";
        document.getElementById(id).style.display = "block";
    }

    // Public E-mail Signature page; editing is separately verified in its iframe.
    const signaturePage = document.getElementById("emailSignaturePage");
    const signatureChooser = document.getElementById("emailSignatureDivisionChooser");
    const signatureFrameWrap = document.getElementById("emailSignatureFrameWrap");
    const signatureFrame = document.getElementById("emailSignatureFrame");
    const signatureBackButton = document.getElementById("emailSignatureBackButton");

    // Recheck Admin access after the Signature Editor iframe finishes loading.
    signatureFrame.addEventListener("load", () => {
        try {
            const frameWindow = signatureFrame.contentWindow;
            if (frameWindow &&
                typeof frameWindow.refreshSignatureAdminAccess === "function") {
                frameWindow.refreshSignatureAdminAccess();
            }


        } catch (error) {
            console.warn("Signature Editor access refresh failed:", error);
        }
    });

    document.getElementById("emailSignatureDashboardButton")?.addEventListener("click", () => {
        hideFeaturePages();
        adminPage.style.display = "none";
        document.getElementById("createEmployeeMenuPage").style.display = "none";
        listPage.style.display = "none";
        signatureChooser.style.display = "grid";
        signatureFrameWrap.style.display = "none";
        signatureFrame.src = "about:blank";
        signatureBackButton.textContent = "← Back";
        signaturePage.style.display = "block";
        window.scrollTo(0, 0);
    });

    function openEmailSignatureDivision(file) {
        signatureChooser.style.display = "none";
        signatureFrameWrap.style.display = "block";
        signatureBackButton.textContent = "← Back";
        signatureFrame.src = file;
        window.scrollTo(0, 0);
    }

    document.getElementById("emailSignatureOldHeadOfficeButton")?.addEventListener("click", () => {
        openEmailSignatureDivision("email-signature-headoffice-old-logo.html");
    });

    document.getElementById("emailSignatureOldFactoryButton")?.addEventListener("click", () => {
        openEmailSignatureDivision("email-signature-factory-old-logo.html");
    });

    document.getElementById("emailSignatureHeadOfficeButton")?.addEventListener("click", () => {
        openEmailSignatureDivision("email-signature-headoffice.html");
    });

    document.getElementById("emailSignatureFactoryButton")?.addEventListener("click", () => {
        openEmailSignatureDivision("email-signature-factory.html");
    });

    document.getElementById("emailSignatureNiraanButton")?.addEventListener("click", () => {
        openEmailSignatureDivision("email-signature-niraan.html");
    });

    signatureBackButton?.addEventListener("click", () => {
        signatureFrame.src = "about:blank";

        if (signatureFrameWrap.style.display !== "none") {
            signatureFrameWrap.style.display = "none";
            signatureChooser.style.display = "grid";
            signatureBackButton.textContent = "← Back";
        } else {
            signaturePage.style.display = "none";
            listPage.style.display = "block";
        }

        window.scrollTo(0, 0);
    });

    const photoCard = document.querySelector("#adminPage > .admin-card");
    const editCard = document.getElementById("editExistingEmployeeCard");
    const addCards = document.querySelectorAll("#employeeAddAdminOnly > .admin-card");

    if (photoCard) document.getElementById("employeePhotoUploadContent").appendChild(photoCard);
    if (editCard) document.getElementById("editExistingEmployeeContent").appendChild(editCard);

    if (addCards.length >= 2) {
        document.getElementById("addHeadOfficeEmployeeContent").appendChild(addCards[0]);
        document.getElementById("addFactoryEmployeeContent").appendChild(addCards[1]);
    }

    const oldWrapper = document.getElementById("employeeAddAdminOnly");
    if (oldWrapper) oldWrapper.style.display = "none";

    document.getElementById("createNewEmployeeButton")?.addEventListener("click", () => {
        if (employeeAccessRole !== "admin" &&
            !(employeeAccessRole === "editor" && employeeAccessPermissions.create_employee_access)) return;
        if (!accessToken || !employeeAccessRole) {
            updateDashboardAdminState();
            return;
        }

        hideFeaturePages();
        listPage.style.display = "none";
        adminPage.style.display = "none";
        document.getElementById("createEmployeeMenuPage").style.display = "block";
        window.scrollTo(0, 0);
    });

    document.getElementById("createEmployeeMenuBackButton")?.addEventListener("click", () => {
        document.getElementById("createEmployeeMenuPage").style.display = "none";
        listPage.style.display = "block";
        window.scrollTo(0, 0);
    });

    document.getElementById("addHeadOfficeEmployeeMenuButton")?.addEventListener("click", () => openFeaturePage("addHeadOfficeEmployeePage"));
    document.getElementById("addFactoryEmployeeMenuButton")?.addEventListener("click", () => openFeaturePage("addFactoryEmployeePage"));
    document.getElementById("employeePhotoUploadMenuButton")?.addEventListener("click", () => openFeaturePage("employeePhotoUploadPage"));
    document.getElementById("editExistingEmployeeMenuButton")?.addEventListener("click", () => openFeaturePage("editExistingEmployeePage"));

    // Main Admin-only Employee ID Card page.
    document.getElementById("employeeIdCardDashboardButton")?.addEventListener("click", async () => {
        if (!accessToken) {
            listPage.style.display = "none";
            adminPage.style.display = "block";
            window.scrollTo(0, 0);
            return;
        }
        if (!(await verifyEmployeeAdminAccess())) {
            alert("Only the Main Admin can access Employee ID Cards.");
            return;
        }
        hideFeaturePages();
        listPage.style.display = "none";
        adminPage.style.display = "none";
        document.getElementById("createEmployeeMenuPage").style.display = "none";
        document.getElementById("employeeIdCardPage").style.display = "block";
        window.loadEmployeeIdCardEmployees?.("headoffice");
        window.scrollTo(0, 0);
    });

    document.getElementById("employeeIdCardBackButton")?.addEventListener("click", () => {
        hideFeaturePages();
        listPage.style.display = "block";
        window.scrollTo(0, 0);
    });



    // Public PABX List access from Dashboard; Admin login is not required.
    document.getElementById("employeePabxDashboardButton")?.addEventListener("click", () => {
        hideFeaturePages();
        listPage.style.display = "none";
        adminPage.style.display = "none";
        document.getElementById("createEmployeeMenuPage").style.display = "none";
        document.getElementById("employeePabxListPage").style.display = "block";
        loadEmployeePabxList("headoffice");
        window.scrollTo(0, 0);
    });

    document.getElementById("employeePabxListBackButton")?.addEventListener("click", () => {
        hideFeaturePages();
        listPage.style.display = "block";
        window.scrollTo(0, 0);
    });

    const pabxStatus = document.getElementById("employeePabxListStatus");
    const pabxContent = document.getElementById("employeePabxListContent");
    const headOfficePabxButton = document.getElementById("headOfficePabxButton");
    const factoryPabxButton = document.getElementById("factoryPabxButton");


    const pabxSearchInput = document.getElementById("employeePabxSearch");
    const pabxSuggestions = document.getElementById("employeePabxSuggestions");
    const pabxSearchClear = document.getElementById("employeePabxSearchClear");
    let pabxEmployees = [];
    let pabxSourceName = "Head Office";

    function pabxDepartment(employee) {
        return String(employee.group_department || employee.department || "Other").trim();
    }

    function renderPabxSuggestions(matches) {
        if (!pabxSuggestions || !pabxSearchInput) return;
        pabxSuggestions.replaceChildren();
        const suggestions = matches.slice(0, 8);

        suggestions.forEach(employee => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "pabx-suggestion";
            button.setAttribute("role", "option");

            const identity = document.createElement("span");
            identity.className = "pabx-suggestion-identity";
            identity.textContent = `${employee.employee_no || "-"} — ${getEmployeeDisplayName(employee)}`;

            const department = document.createElement("small");
            department.textContent = pabxDepartment(employee);

            button.append(identity, department);
            button.addEventListener("click", () => {
                pabxSearchInput.value = String(employee.employee_no || employee.employee_name || "");
                pabxSuggestions.hidden = true;
                pabxSearchInput.setAttribute("aria-expanded", "false");
                renderPabxTable([employee]);
                pabxStatus.textContent = `${pabxSourceName}: ${getEmployeeDisplayName(employee)} (${employee.employee_no || "No ID"})`;
            });
            pabxSuggestions.appendChild(button);
        });

        pabxSuggestions.hidden = suggestions.length === 0;
        pabxSearchInput.setAttribute("aria-expanded", suggestions.length ? "true" : "false");
    }

    function renderPabxTable(employees) {
        pabxContent.replaceChildren();
        if (!employees.length) return;

        const departmentColorMap =
            getDepartmentPastelColorMap(employees.map(pabxDepartment));
        const table = document.createElement("table");
        table.className = "employee-pabx-table";
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        const pabxHeaders = isBangla
            ? ["ক্রমিক", "বিভাগ", "নাম", "পদবি", "পিএবিএক্স"]
            : ["Sl.", "Department", "Name", "Designation", "PABX"];

        pabxHeaders.forEach((label, headerIndex) => {
            const th = document.createElement("th");
            th.textContent = label;
            th.className = [
                "pabx-serial-header",
                "pabx-department-header",
                "pabx-name-header",
                "pabx-designation-header",
                "pabx-number-header"
            ][headerIndex];
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);
        const tbody = document.createElement("tbody");
        let departmentSerial = 0;

        employees.forEach((employee, index) => {
            const row = document.createElement("tr");
            const currentDepartment = pabxDepartment(employee);
            const departmentColor = departmentColorMap.get(currentDepartment);
            row.style.backgroundColor = departmentColor;

            const previousDepartment = index > 0
                ? pabxDepartment(employees[index - 1])
                : null;
            const isNewDepartment = currentDepartment !== previousDepartment;
            departmentSerial = isNewDepartment ? 1 : departmentSerial + 1;

            const slCell = document.createElement("td");
            slCell.className = "pabx-serial-cell";
            slCell.textContent = isBangla
                ? toBanglaDigits(departmentSerial)
                : String(departmentSerial);
            slCell.style.backgroundColor = departmentColor;
            row.appendChild(slCell);

            if (isNewDepartment) {
                const departmentCount = employees.slice(index)
                    .findIndex(item => pabxDepartment(item) !== currentDepartment);
                const departmentCell = document.createElement("td");
                departmentCell.textContent = currentDepartment;
                departmentCell.rowSpan = departmentCount === -1
                    ? employees.length - index : departmentCount;
                departmentCell.className = "pabx-department-cell";
                departmentCell.style.backgroundColor = departmentColor;
                departmentCell.style.color = "#263445";
                departmentCell.style.fontWeight = "700";
                row.appendChild(departmentCell);
            }

            [
                getEmployeeDisplayName(employee),
                employee.designation || "-",
                employee.pabx_number || "-"
            ].forEach((value, valueIndex) => {
                const td = document.createElement("td");
                td.className = [
                    "pabx-name-cell",
                    "pabx-designation-cell",
                    "pabx-number-cell"
                ][valueIndex];
                td.textContent = valueIndex === 2
                    ? toBanglaDigits(value)
                    : String(value);
                td.style.backgroundColor = departmentColor;
                row.appendChild(td);
            });
            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        pabxContent.appendChild(table);
    }

    function updatePabxSearch() {
        if (!pabxSearchInput) return;
        const query = pabxSearchInput.value.trim().toLocaleLowerCase();

        const isBangla = window.DekkoLanguage?.get?.() === "bn";

        if (!query) {
            if (pabxSuggestions) {
                pabxSuggestions.replaceChildren();
                pabxSuggestions.hidden = true;
            }
            pabxSearchInput.setAttribute("aria-expanded", "false");
            renderPabxTable(pabxEmployees);
            const sourceLabel = pabxSourceName === "Factory"
                ? "ফ্যাক্টরি" : "হেড অফিস";
            pabxStatus.textContent = pabxEmployees.length
                ? (isBangla
                    ? `${sourceLabel}: ${toBanglaDigits(pabxEmployees.length)} জন কর্মী`
                    : `${pabxSourceName}: ${pabxEmployees.length} employees`)
                : (isBangla ? "কোনো কর্মী পাওয়া যায়নি।" : "কোনো কর্মচারী পাওয়া যায়নি।");
            return;
        }

        const matches = pabxEmployees.filter(employee =>
            String(employee.employee_no || "").toLocaleLowerCase().includes(query) ||
            (String(employee.employee_name || "").toLocaleLowerCase().includes(query) ||
             String(employee.employee_name_bangla || "").toLocaleLowerCase().includes(query))
        );
        renderPabxSuggestions(matches);
        renderPabxTable(matches);
        pabxStatus.textContent = matches.length
            ? (isBangla
                ? `সার্চের ফলাফল: ${toBanglaDigits(matches.length)} জন কর্মী`
                : `Search results: ${matches.length} employees`)
            : (isBangla ? "কোনো মিল পাওয়া যায়নি।" : "No matching employees found.");
    }

    document.addEventListener("dekko:languagechange", updatePabxSearch);
    pabxSearchInput?.addEventListener("input", updatePabxSearch);
    pabxSearchInput?.addEventListener("keydown", event => {
        if (event.key === "Escape" && pabxSuggestions) {
            pabxSuggestions.hidden = true;
            pabxSearchInput.setAttribute("aria-expanded", "false");
        }
        if (event.key === "Enter" && pabxSuggestions && !pabxSuggestions.hidden) {
            const first = pabxSuggestions.querySelector(".pabx-suggestion");
            if (first) first.click();
        }
    });
    pabxSearchClear?.addEventListener("click", () => {
        if (pabxSearchInput) pabxSearchInput.value = "";
        updatePabxSearch();
        pabxSearchInput?.focus();
    });

    async function loadEmployeePabxList(source) {
        if (!pabxContent || !pabxStatus) return;
        const isFactory = source === "factory";
        const viewName = isFactory
            ? "employee_directory_factory_public"
            : "employee_directory_public";

        pabxSourceName = isFactory ? "Factory" : "Head Office";
        headOfficePabxButton?.classList.toggle("active", !isFactory);
        factoryPabxButton?.classList.toggle("active", isFactory);
        if (pabxSearchInput) pabxSearchInput.value = "";
        if (pabxSuggestions) {
            pabxSuggestions.replaceChildren();
            pabxSuggestions.hidden = true;
        }
        pabxStatus.textContent = window.DekkoLanguage?.get?.() === "bn"
            ? "কর্মীদের তথ্য লোড হচ্ছে..."
            : "Loading employees...";
        pabxContent.replaceChildren();

        try {
            const fields = isFactory
                ? "employee_no,department,employee_name,employee_name_bangla,designation,pabx_number"
                : "employee_no,department,group_department,employee_name,employee_name_bangla,designation,pabx_number";

            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/${viewName}?select=${fields}&order=department.asc,employee_name.asc`,
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: `Bearer ${SUPABASE_KEY}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Employee list could not load (" + response.status + ").");
            }

            pabxEmployees = await response.json();
            pabxEmployees.sort((a, b) => {
                const departmentCompare = pabxDepartment(a).localeCompare(
                    pabxDepartment(b), undefined, { sensitivity: "base" }
                );
                if (departmentCompare !== 0) return departmentCompare;

                const designationA = normalizeDesignation(a.designation);
                const designationB = normalizeDesignation(b.designation);
                const rankA = DESIGNATION_RANK.has(designationA)
                    ? DESIGNATION_RANK.get(designationA) : DESIGNATION_ORDER.length;
                const rankB = DESIGNATION_RANK.has(designationB)
                    ? DESIGNATION_RANK.get(designationB) : DESIGNATION_ORDER.length;

                if (rankA !== rankB) return rankA - rankB;
                return String(a.employee_name || "").localeCompare(String(b.employee_name || ""));
            });

            updatePabxSearch();
        } catch (error) {
            pabxStatus.textContent = error.message;
        }
    }

    headOfficePabxButton?.addEventListener("click", () => loadEmployeePabxList("headoffice"));
    factoryPabxButton?.addEventListener("click", () => loadEmployeePabxList("factory"));

    document.querySelectorAll("[data-create-employee-back]").forEach(button => {
        button.addEventListener("click", () => {
            hideFeaturePages();
            document.getElementById("createEmployeeMenuPage").style.display = "block";
        });
    });
})();

updateDashboardAdminState();
restoreSavedAdminSession();


/* =========================
   ADMIN LOGIN
========================= */

loginButton.addEventListener(
    "click",
    async function() {

        const email =
            adminEmail.value.trim();


        const password =
            adminPassword.value;


        if (!email) {

            loginStatus.textContent =
                "Please enter email.";

            return;

        }


        if (!password) {

            loginStatus.textContent =
                "Please enter password.";

            return;

        }


        loginStatus.textContent =
            "Logging in...";


        try {

            const response =
                await fetch(
                    `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
                    {
                        method: "POST",

                        headers: {
                            "apikey": SUPABASE_KEY,
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            email: email,
                            password: password
                        })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error_description ||
                    data.msg ||
                    "Login failed."
                );

            }


            accessToken = data.access_token;

            employeeAccessRole = await getEmployeeAccessRole();
            if (!employeeAccessRole) {
                accessToken = null;
                employeeAccessRole = null;
                localStorage.removeItem("dekko_admin_session");
                setEmployeeAdminPanelVisible(false);
                throw new Error("This account is not authorized to access the Employee Management panel.");
            }

            setEmployeeAdminPanelVisible(true);

            if (rememberLogin && rememberLogin.checked) {

                localStorage.setItem(
                    "dekko_admin_session",
                    JSON.stringify({
                        access_token: data.access_token,
                        refresh_token: data.refresh_token || null
                    })
                );

            } else {

                localStorage.removeItem(
                    "dekko_admin_session"
                );
            }


            loginStatus.textContent =
                "Login successful!";


            adminEmail.value = "";

            adminPassword.value = "";


            loginPage.style.display = "none";
            adminPage.style.display = "none";
            document.getElementById("createEmployeeMenuPage").style.display = "none";
            listPage.style.display = "block";
            setEmployeeAdminPanelVisible(true);
            await loadDashboardAdminProfile();
            updateDashboardAdminState();

            uploadStatus.textContent = "";
        loadEmployeeSelect();

            if (window.__openSalaryAfterLogin) {
                window.__openSalaryAfterLogin = false;

                const salaryBtn =
                    document.getElementById("salaryButton");

                if (salaryBtn) salaryBtn.click();
            }


        } catch (error) {

            console.error(error);


            loginStatus.textContent =
                "Login failed: " +
                error.message;

        }

    }
);


/* =========================
   ADMIN BACK
========================= */


adminBackButton.addEventListener("click", function() {
    [
        "addHeadOfficeEmployeePage",
        "addFactoryEmployeePage",
        "employeePhotoUploadPage",
        "editExistingEmployeePage"
    ].forEach(id => {
        const page = document.getElementById(id);
        if (page) page.style.display = "none";
    });

    adminPage.style.display = "none";
    document.getElementById("createEmployeeMenuPage").style.display = "none";
    listPage.style.display = "block";
    uploadStatus.textContent = "";
    updateDashboardAdminState();
});

logoutButton.addEventListener("click", function() {
    accessToken = null;
    employeeAccessRole = null;
    resetDashboardIdentity();
    localStorage.removeItem("dekko_admin_session");

    [
        "createEmployeeMenuPage",
        "addHeadOfficeEmployeePage",
        "addFactoryEmployeePage",
        "employeePhotoUploadPage",
        "editExistingEmployeePage"
    ].forEach(id => {
        const page = document.getElementById(id);
        if (page) page.style.display = "none";
    });

    adminPage.style.display = "none";
    loginPage.style.display = "none";
    listPage.style.display = "block";
    setEmployeeAdminPanelVisible(false);
    updateDashboardAdminState();
    uploadStatus.textContent = "";
});

const photoCropEditor = document.getElementById("photoCropEditor");
const photoCropCanvas = document.getElementById("photoCropCanvas");
const photoCropZoom = document.getElementById("photoCropZoom");
const photoCropCancel = document.getElementById("photoCropCancel");
const photoCropConfirm = document.getElementById("photoCropConfirm");

let cropImage = null;
let cropScale = 1;
let cropBaseScale = 1;
let cropOffsetX = 0;
let cropOffsetY = 0;
let cropPointer = null;
let cropStartX = 0;
let cropStartY = 0;
let cropStartOffsetX = 0;
let cropStartOffsetY = 0;

const squareCropEnabled = Boolean(
    photoCropEditor &&
    photoCropCanvas &&
    photoCropZoom &&
    photoCropCancel &&
    photoCropConfirm
);

if (squareCropEnabled) {
    uploadPhotoButton.hidden = true;

    const cropContext = photoCropCanvas.getContext("2d");
    const cropSize = photoCropCanvas.width;

    function drawPhotoCrop() {
        if (!cropImage) return;

        const scale = cropBaseScale * cropScale;
        const width = cropImage.naturalWidth * scale;
        const height = cropImage.naturalHeight * scale;

        const minX = cropSize - width;
        const minY = cropSize - height;

        cropOffsetX = Math.min(0, Math.max(minX, cropOffsetX));
        cropOffsetY = Math.min(0, Math.max(minY, cropOffsetY));

        cropContext.clearRect(0, 0, cropSize, cropSize);
        cropContext.fillStyle = "#e2e8f0";
        cropContext.fillRect(0, 0, cropSize, cropSize);
        cropContext.drawImage(
            cropImage,
            cropOffsetX,
            cropOffsetY,
            width,
            height
        );
    }

    function openPhotoCrop(file) {
        const imageUrl = URL.createObjectURL(file);
        const image = new Image();

        image.onload = function() {
            if (cropImage?.src?.startsWith("blob:")) {
                URL.revokeObjectURL(cropImage.src);
            }

            cropImage = image;
            cropBaseScale = Math.max(
                cropSize / image.naturalWidth,
                cropSize / image.naturalHeight
            );
            cropScale = 1;
            cropOffsetX = (cropSize - image.naturalWidth * cropBaseScale) / 2;
            cropOffsetY = (cropSize - image.naturalHeight * cropBaseScale) / 2;
            photoCropZoom.value = "1";
            photoCropEditor.hidden = false;
            drawPhotoCrop();
            uploadStatus.textContent = "Adjust the photo, then confirm to upload.";
        };

        image.onerror = function() {
            URL.revokeObjectURL(imageUrl);
            uploadStatus.textContent = "Could not open this image. Please choose another photo.";
            photoInput.value = "";
        };

        image.src = imageUrl;
    }

    photoCropCanvas.addEventListener("pointerdown", function(event) {
        if (!cropImage) return;

        cropPointer = event.pointerId;
        cropStartX = event.clientX;
        cropStartY = event.clientY;
        cropStartOffsetX = cropOffsetX;
        cropStartOffsetY = cropOffsetY;
        photoCropCanvas.setPointerCapture(event.pointerId);
    });

    photoCropCanvas.addEventListener("pointermove", function(event) {
        if (cropPointer !== event.pointerId || !cropImage) return;

        const rect = photoCropCanvas.getBoundingClientRect();
        const scaleX = cropSize / rect.width;
        const scaleY = cropSize / rect.height;

        cropOffsetX = cropStartOffsetX + (event.clientX - cropStartX) * scaleX;
        cropOffsetY = cropStartOffsetY + (event.clientY - cropStartY) * scaleY;
        drawPhotoCrop();
    });

    function stopCropDrag(event) {
        if (cropPointer === event.pointerId) cropPointer = null;
    }

    photoCropCanvas.addEventListener("pointerup", stopCropDrag);
    photoCropCanvas.addEventListener("pointercancel", stopCropDrag);
    photoCropCanvas.addEventListener("lostpointercapture", stopCropDrag);

    photoCropZoom.addEventListener("input", function() {
        if (!cropImage) return;

        const oldScale = cropBaseScale * cropScale;
        const centerX = cropSize / 2;
        const centerY = cropSize / 2;
        const imageX = (centerX - cropOffsetX) / oldScale;
        const imageY = (centerY - cropOffsetY) / oldScale;

        cropScale = Number(photoCropZoom.value);
        const newScale = cropBaseScale * cropScale;

        cropOffsetX = centerX - imageX * newScale;
        cropOffsetY = centerY - imageY * newScale;
        drawPhotoCrop();
    });

    photoCropCancel.addEventListener("click", function() {
        if (cropImage?.src?.startsWith("blob:")) {
            URL.revokeObjectURL(cropImage.src);
        }
        cropImage = null;
        cropPointer = null;
        photoCropEditor.hidden = true;
        photoInput.value = "";
        uploadStatus.textContent = "Photo selection cancelled. No upload was made.";
    });

    photoCropConfirm.addEventListener("click", async function() {
        if (!cropImage) {
            uploadStatus.textContent = "Please select a photo first.";
            return;
        }

        photoCropConfirm.disabled = true;
        uploadStatus.textContent = "Preparing cropped photo...";

        try {
            const blob = await new Promise((resolve, reject) => {
                photoCropCanvas.toBlob(
                    result => result ? resolve(result) : reject(new Error("Could not create cropped photo.")),
                    "image/jpeg",
                    0.92
                );
            });

            const selected = employeeSelect.selectedOptions[0];
            const source = selected?.dataset.source;
            const employeeNo = selected?.dataset.employeeNo;

            if (!source || !employeeNo) {
                throw new Error("Please select an employee before uploading.");
            }

            const standaloneSource = document.body.dataset.employeeStandaloneSource;
            if (standaloneSource && source !== standaloneSource) {
                throw new Error("This page can only upload photos for its own employee category.");
            }

            if (!accessToken) {
                throw new Error("Please log in first.");
            }

            const croppedFile = new File(
                [blob],
                `${employeeNo}_cropped.jpg`,
                { type: "image/jpeg" }
            );

            await uploadEmployeePhoto(croppedFile, source, employeeNo);
            if (uploadStatus.textContent.startsWith("Photo uploaded successfully")) {
                photoCropEditor.hidden = true;
                if (cropImage?.src?.startsWith("blob:")) {
                    URL.revokeObjectURL(cropImage.src);
                }
                cropImage = null;
            }
        } catch (error) {
            console.error("Photo crop/upload error:", error);
            uploadStatus.textContent = "Upload failed: " + (error?.message || "Unexpected error.");
        } finally {
            photoCropConfirm.disabled = false;
        }
    });

    photoInput.addEventListener("change", function() {
        const file = photoInput.files?.[0];
        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            uploadStatus.textContent = "Please choose a JPG, PNG, or WebP image.";
            photoInput.value = "";
            return;
        }

        if (file.size < 1 || file.size > 10 * 1024 * 1024) {
            uploadStatus.textContent = "Photo size must be 10 MB or less.";
            photoInput.value = "";
            return;
        }

        openPhotoCrop(file);
    });
}

async function uploadEmployeePhoto(file, source, employeeNo) {
    if (!accessToken) {
        throw new Error("Please log in first.");
    }

    uploadPhotoButton.disabled = true;
    if (photoCropConfirm) photoCropConfirm.disabled = true;
    uploadStatus.textContent = "Uploading cropped photo...";

    try {
        const form = new FormData();
        form.append("file", file, file.name);
        form.append("source", source);
        form.append("employeeNo", employeeNo);

        const uploadResponse = await fetch(
            `${SUPABASE_URL}/functions/v1/upload-employee-photo`,
            {
                method: "POST",
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: `Bearer ${accessToken}`
                },
                body: form
            }
        );

        let result = {};
        try {
            result = await uploadResponse.json();
        } catch (_) {
            // Handle non-JSON responses below.
        }

        if (!uploadResponse.ok || result.success !== true) {
            throw new Error(
                result.error || `Upload failed (HTTP ${uploadResponse.status}).`
            );
        }

        uploadStatus.textContent =
            `Photo uploaded successfully for ${source === "factory" ? "কারখানা" : "প্রধান কার্যালয়"} employee ${employeeNo}.`;

        photoInput.value = "";
        await loadEmployees(source);
        await loadEmployeeSelect();
        employeeSelect.value = `${source}::${employeeNo}`;
    } finally {
        uploadPhotoButton.disabled = false;
        if (photoCropConfirm) photoCropConfirm.disabled = false;
    }
}

if (!squareCropEnabled) {
    uploadPhotoButton.addEventListener("click", async function() {
        const selected = employeeSelect.selectedOptions[0];
        const source = selected?.dataset.source;
        const employeeNo = selected?.dataset.employeeNo;
        const file = photoInput.files?.[0];

        if (!source || !employeeNo) {
            uploadStatus.textContent = "Please select an employee.";
            return;
        }

        if (!file) {
            uploadStatus.textContent = "Please choose a photo file first.";
            photoInput.focus();
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            uploadStatus.textContent = "Please choose a JPG, PNG, or WebP image.";
            return;
        }

        if (file.size < 1 || file.size > 10 * 1024 * 1024) {
            uploadStatus.textContent = "Photo size must be 10 MB or less.";
            return;
        }

        try {
            await uploadEmployeePhoto(file, source, employeeNo);
        } catch (error) {
            console.error("Photo upload error:", error);
            uploadStatus.textContent =
                "Upload failed: " + (error?.message || "Unexpected error.");
        }
    });

    photoInput.addEventListener("change", function() {
        const file = photoInput.files?.[0];
        if (file) uploadStatus.textContent = "Selected file: " + file.name;
    });
}

/* =========================
   BACK BUTTON
========================= */

backButton.addEventListener(

    "click",

    function() {

        detailsPage.style.display =
            "none";

        if (detailsPreviousPage === "adminEdit") {
            listPage.style.display = "none";
            allEmployeesPage.style.display = "none";
            departmentPage.style.display = "none";
            favoritePage.style.display = "none";
            const editPage = document.getElementById("editExistingEmployeePage");
            if (editPage) editPage.style.display = "block";
        } else if (detailsPreviousPage === "favorite") {

            listPage.style.display =
                "none";

            departmentPage.style.display =
                "none";

            favoritePage.style.display =
                "block";

            showFavoriteEmployees();

        } else if (detailsPreviousPage === "department") {

            listPage.style.display =
                "none";

            allEmployeesPage.style.display =
                "none";

            favoritePage.style.display =
                "none";

            departmentPage.style.display =
                "block";

            departmentCards.style.display =
                "none";

        } else if (detailsPreviousPage === "allEmployees") {

            departmentPage.style.display =
                "none";

            favoritePage.style.display =
                "none";

            listPage.style.display =
                "none";

            allEmployeesPage.style.display =
                "block";


        } else {

            favoritePage.style.display =
                "none";

            departmentPage.style.display =
                "none";

            listPage.style.display =
                "block";

            departmentSection.style.display =
                "block";

            employeeList.style.display =
                "block";
        }

        window.scrollTo({
            top: detailsPreviousPage === "allEmployees" ? detailsPreviousScrollY : 0,
            behavior: "smooth"
        });

    }

);


/* =========================
   ALL DEPARTMENTS
========================= */

allDepartmentsButton.addEventListener(
    "click",
    function() {

        listPage.style.display = "none";
        allEmployeesPage.style.display = "none";
        favoritePage.style.display = "none";
        birthdayPage.style.display = "none";
        detailsPage.style.display = "none";

        departmentCards.style.display = "grid";
        departmentEmployeeList.innerHTML = "";

        departmentPage.style.display = "block";

        departmentPageTitle.textContent = "🏢 All Departments (Head Office)";
        departmentEmployeeList.innerHTML = "";

        showDepartmentCards();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);


/* =========================
   FAVORITE EMPLOYEES
========================= */

favoriteEmployeesButton.addEventListener(
    "click",
    function() {

        showFavoriteEmployees();

        listPage.style.display = "none";
        departmentPage.style.display = "none";
        favoritePage.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);


favoriteBackButton.addEventListener(
    "click",
    function() {

        favoritePage.style.display = "none";
        listPage.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);


/* =========================
   DEPARTMENT / ALL EMPLOYEES
========================= */

allEmployeesButton.addEventListener(
    "click",
    function() {

        searchInput.value = "";

        listPage.style.display = "none";
        departmentPage.style.display = "none";
        favoritePage.style.display = "none";
        birthdayPage.style.display = "none";

        allEmployeesPage.style.display = "block";

        if (designationFilter) designationFilter.value = "";
        if (departmentFilter) departmentFilter.value = "";
        if (bloodGroupFilter) bloodGroupFilter.value = "";
        loadEmployees("headoffice");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);

if (allFactoryEmployeesButton) {
    allFactoryEmployeesButton.addEventListener("click", function() {
        searchInput.value = "";
        if (designationFilter) designationFilter.value = "";
        if (departmentFilter) departmentFilter.value = "";
        if (bloodGroupFilter) bloodGroupFilter.value = "";

        listPage.style.display = "none";
        departmentPage.style.display = "none";
        favoritePage.style.display = "none";
        birthdayPage.style.display = "none";
        detailsPage.style.display = "none";
        allEmployeesPage.style.display = "block";

        loadEmployees("factory");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (allEmployeesBackButton) {
    allEmployeesBackButton.addEventListener(
        "click",
        function() {

            allEmployeesPage.style.display = "none";
            listPage.style.display = "block";
            loadEmployees("headoffice");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    );
}


/* =========================
   SEARCH
========================= */

searchInput.addEventListener(
    "input",
    function() {

        const searchText =
            searchInput.value
                .toLowerCase()
                .trim();

        const selectedDesignation =
            designationFilter
                ? designationFilter.value
                : "";

        const selectedBloodGroup = bloodGroupFilter ? bloodGroupFilter.value : "";
        const selectedDepartment = departmentFilter ? departmentFilter.value : "";

        const filtered =
            employees.filter(employee => {

                const matchesDesignation =
                    !selectedDesignation ||
                    normalizeDesignation(
                        employee.designation
                    ) === selectedDesignation;

                const text =
                    `${employee.employee_name || ""} ${employee.employee_name_bangla || ""} ` +
                    `${employee.employee_no || ""} ` +
                    `${employee.company || ""} ` +
                    `${employee.department || ""} ` +
                    `${employee.designation || ""}`;

                const matchesSearch =
                    !searchText ||
                    text.toLowerCase()
                        .includes(searchText);

                const matchesBloodGroup =
                    !selectedBloodGroup ||
                    String(employee.blood_group || "").trim().toUpperCase() === selectedBloodGroup;

                return matchesDesignation &&
                    matchesBloodGroup &&
                    (!selectedDepartment ||
                        String(employee.department || "Other").trim().toLowerCase() === selectedDepartment.toLowerCase()) &&
                    matchesSearch;
            });

        showEmployees(filtered);

    }
);



/* =========================
   CLEAR SEARCH
========================= */

document.addEventListener("dekko:languagechange", () => {
    if (searchInput) {
        searchInput.dispatchEvent(new Event("input"));
    }
});


clearSearch.addEventListener(
    "click",
    function() {

        searchInput.value = "";

        if (designationFilter) {
            designationFilter.value = "";
        }

        if (bloodGroupFilter) {
            bloodGroupFilter.value = "";
        }
        if (departmentFilter) {
            departmentFilter.value = "";
        }

        showEmployees(employees);


        searchInput.focus();

    }
);


/* =========================
   START APP
========================= */

loadEmployees();


/* =========================
   BIRTHDAY FEATURE
========================= */

function renderHomeBirthdayCelebrations() {
    const list = document.getElementById("homeBirthdayList");
    if (!list) return;

    const isBangla = window.DekkoLanguage?.get?.() === "bn";
    const monthNames = isBangla
        ? ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
           "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"]
        : ["January", "February", "March", "April", "May", "June",
           "July", "August", "September", "October", "November", "December"];

    // Upcoming 7 days: today through the next 6 days.
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weekDates = new Map();
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const key =
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        weekDates.set(key, {
            order: i,
            label: (isBangla ? toBanglaDigits(date.getDate()) : date.getDate()) + " " + monthNames[date.getMonth()]
        });
    }

    const upcoming = (Array.isArray(employees) ? employees : [])
        .map(employee => {
            const raw = String(employee.birthday_text || "").trim();
            const parts = raw.match(/^(\d{1,2})-(\d{1,2})$/);

            if (!parts) return null;

            const day = Number(parts[1]);
            const month = Number(parts[2]);

            if (
                month < 1 || month > 12 ||
                day < 1 || day > new Date(2024, month, 0).getDate()
            ) return null;

            const key =
                String(month).padStart(2, "0") + "-" +
                String(day).padStart(2, "0");

            const weekDate = weekDates.get(key);
            if (!weekDate) return null;

            return {
                employee,
                order: weekDate.order,
                dateLabel: weekDate.label
            };
        })
        .filter(Boolean)
        .sort((a, b) => a.order - b.order);

    const birthdayKicker = document.querySelector(
        "#birthdayButton .dashboard-kicker"
    );
    if (birthdayKicker) {
        const isBangla = window.DekkoLanguage?.get?.() === "bn";

        birthdayKicker.textContent = isBangla
            ? `${toBanglaDigits(upcoming.length)}টি জন্মদিন`
            : `${upcoming.length} BIRTHDAYS`;
    }

    if (!upcoming.length) {
        list.innerHTML =
            '<p class="home-birthday-empty">No birthdays this week.</p>';
        return;
    }

    list.innerHTML = upcoming.map(({ employee, dateLabel }) => {
        const name = getEmployeeDisplayName(employee);
        const designation = employee.designation || "";
        const department = employee.department || "";
        const displayDesignation = isBangla
            ? window.DekkoLanguage?.translateDesignation(designation) || designation
            : designation;
        const displayDepartment = isBangla
            ? window.DekkoLanguage?.translateDepartment(department) || department
            : department;
        const role = displayDesignation && displayDepartment
            ? `${displayDesignation} - ${displayDepartment}`
            : displayDesignation || displayDepartment;

        return `
            <article class="home-birthday-card">
                <div class="home-birthday-photo-wrap">
                    ${getPhoto(employee)}
                </div>
                <div class="home-birthday-info">
                    <div class="home-birthday-name">${name}</div>
                    <div class="home-birthday-role">${role}</div>
                    <div class="home-birthday-date">${dateLabel}</div>
                </div>
            </article>`;
    }).join("");
}

document.addEventListener("dekko:languagechange", () => {
    renderHomeBirthdayCelebrations();
});

let selectedBirthdayMonth = null;
let selectedBirthdayEmployees = [];
let birthdayEmployees = [];
let birthdaySourceName = "";
let birthdayLoadRequestId = 0;

const headOfficeBirthdayButton = document.getElementById("headOfficeBirthdayButton");
const factoryBirthdayButton = document.getElementById("factoryBirthdayButton");

const birthdayExportActions = document.getElementById("birthdayExportActions");
const birthdayPrintButton = document.getElementById("birthdayPrintButton");
const birthdayExcelButton = document.getElementById("birthdayExcelButton");
const birthdayPdfButton = document.getElementById("birthdayPdfButton");

const birthdayMonthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

async function loadBirthdayEmployees(source) {
    const isFactory = source === "factory";
    const viewName = isFactory
        ? "employee_directory_factory_public"
        : "employee_directory_public";
    const requestId = ++birthdayLoadRequestId;

    birthdaySourceName = isFactory ? "Factory" : "Head Office";
    headOfficeBirthdayButton?.classList.toggle("active", !isFactory);
    factoryBirthdayButton?.classList.toggle("active", isFactory);

    selectedBirthdayMonth = null;
    selectedBirthdayEmployees = [];
    birthdayEmployees = [];

    if (birthdayExportActions) birthdayExportActions.style.display = "none";
    if (birthdayMonths) {
        birthdayMonths.style.display = "none";
        birthdayMonths.querySelectorAll("button").forEach(button =>
            button.classList.remove("active")
        );
    }

    if (birthdayEmployeeList) {
        birthdayEmployeeList.innerHTML =
            '<p class="birthday-instruction">Loading ' + birthdaySourceName + ' birthdays...</p>';
    }

    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/${viewName}?select=employee_name,employee_name_bangla,designation,department,birthday_text`,
            {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: `Bearer ${SUPABASE_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Birthday list could not load (" + response.status + ").");
        }

        const data = await response.json();
        if (requestId !== birthdayLoadRequestId) return;

        birthdayEmployees = Array.isArray(data) ? data : [];

        if (birthdayMonths) birthdayMonths.style.display = "grid";

        if (birthdayEmployeeList) {
            birthdayEmployeeList.innerHTML =
                '<p class="birthday-instruction">Select a month to view ' +
                birthdaySourceName + ' birthdays.</p>';
        }
    } catch (error) {
        if (requestId !== birthdayLoadRequestId) return;
        if (birthdayEmployeeList) {
            birthdayEmployeeList.innerHTML =
                '<p class="no-birthday">' + error.message + '</p>';
        }
    }
}

headOfficeBirthdayButton?.addEventListener("click", () =>
    loadBirthdayEmployees("headoffice")
);
factoryBirthdayButton?.addEventListener("click", () =>
    loadBirthdayEmployees("factory")
);

function showBirthdayEmployees(month) {
    if (!birthdayEmployeeList) return;

    selectedBirthdayMonth = Number(month);
    const monthNumber = String(month).padStart(2, "0");
    const monthName = birthdayMonthNames[selectedBirthdayMonth - 1] || "";

    selectedBirthdayEmployees = birthdayEmployees
        .filter(employee => {
            const birthday = String(employee.birthday_text || "").trim();
            return /^\d{1,2}-\d{1,2}$/.test(birthday) &&
                   birthday.split("-")[1].padStart(2, "0") === monthNumber;
        })
        .sort((a, b) => {
            const dayA = parseInt(String(a.birthday_text || "").split("-")[0], 10);
            const dayB = parseInt(String(b.birthday_text || "").split("-")[0], 10);
            return dayA - dayB;
        });

    if (birthdayExportActions) birthdayExportActions.style.display = "flex";

    const hasData = selectedBirthdayEmployees.length > 0;
    [birthdayPrintButton, birthdayExcelButton, birthdayPdfButton].forEach(button => {
        if (button) button.disabled = !hasData;
    });

    if (!hasData) {
        birthdayEmployeeList.innerHTML =
            '<p class="no-birthday">No birthdays in this month.</p>';
        return;
    }

    birthdayEmployeeList.innerHTML = `
        <div class="birthday-table-wrapper">
            <h2 class="birthday-export-heading">Birthday List - ${birthdaySourceName} - ${monthName}</h2>
            <table class="birthday-table">
                <thead>
                    <tr>
                        <th>Sl.</th>
                        <th>Employee Name</th>
                        <th>Designation</th>
                        <th>Department</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${selectedBirthdayEmployees.map((employee, index) => `
                        <tr>
                            <td>${(window.DEKKO_LANGUAGE === "bn"
                                ? String(index + 1).replace(/[0-9]/g, digit => "০১২৩৪৫৬৭৮৯"[Number(digit)])
                                : String(index + 1))}</td>
                            <td>${getEmployeeDisplayName(employee)}</td>
                            <td>${employee.designation || ""}</td>
                            <td>${employee.department || ""}</td>
                            <td>${(() => {
                                const parts = String(employee.birthday_text || "").split("-");
                                if (parts.length === 2) {
                                    const day = parts[0].padStart(2, "0");
                                    const isBangla = window.DEKKO_LANGUAGE === "bn";
                                    const englishMonths = birthdayMonthNames;
                                    const bengaliMonths = [
                                        "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল",
                                        "মে", "জুন", "জুলাই", "আগস্ট",
                                        "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
                                    ];
                                    const monthIndex = parseInt(parts[1], 10) - 1;
                                    const monthLabel = (isBangla ? bengaliMonths : englishMonths)[monthIndex];
                                    const displayDay = isBangla
                                        ? day.replace(/[0-9]/g, digit => "০১২৩৪৫৬৭৮৯"[Number(digit)])
                                        : day;
                                    return monthLabel ? `${displayDay} ${monthLabel}` : employee.birthday_text || "";
                                }
                                return employee.birthday_text || "";
                            })()}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

document.addEventListener("dekko:languagechange", () => {
    if (selectedBirthdayMonth) {
        showBirthdayEmployees(selectedBirthdayMonth);
    }
});

function exportBirthdayExcel() {
    if (!selectedBirthdayEmployees.length || !selectedBirthdayMonth) return;
    const monthName = birthdayMonthNames[selectedBirthdayMonth - 1];
    const table = birthdayEmployeeList.querySelector(".birthday-table");
    if (!table) return;

    const workbookHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: Arial, sans-serif; }
                h2 { text-align: center; }
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid #1976d2; padding: 8px; text-align: left; }
                th { background: #e8edf5; font-weight: bold; }
            </style>
        </head>
        <body>
            <h2>Birthday List - ${birthdaySourceName} - ${monthName}</h2>
            ${table.outerHTML}
        </body>
        </html>`;

    const fileName = `Birthday_List_${birthdaySourceName.replace(/\s+/g, "_")}_${monthName}.xls`;

    if (
        window.AndroidBirthdayExport &&
        typeof window.AndroidBirthdayExport.saveBirthdayExcel === "function"
    ) {
        const base64Html = btoa(unescape(encodeURIComponent("\ufeff" + workbookHtml)));
        window.AndroidBirthdayExport.saveBirthdayExcel(base64Html, fileName);
        return;
    }

    const blob = new Blob(["\ufeff", workbookHtml], {
        type: "application/vnd.ms-excel;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function printBirthdayList() {
    if (!selectedBirthdayEmployees.length) return;

    if (
        window.AndroidBirthdayExport &&
        typeof window.AndroidBirthdayExport.printBirthdayList === "function"
    ) {
        window.AndroidBirthdayExport.printBirthdayList();
        return;
    }

    window.print();
}

if (birthdayPrintButton) {
    birthdayPrintButton.addEventListener("click", printBirthdayList);
}
if (birthdayExcelButton) {
    birthdayExcelButton.addEventListener("click", exportBirthdayExcel);
}
if (birthdayPdfButton) {
    birthdayPdfButton.addEventListener("click", printBirthdayList);
}

function openBirthdayPage() {
    listPage.style.display = "none";
    adminButton.style.setProperty("display", "none", "important");
    document.getElementById("appTitle").style.display = "none";
    departmentSection.style.display = "none";
    employeeList.style.display = "none";
    departmentPage.style.display = "none";
    favoritePage.style.display = "none";
    detailsPage.style.display = "none";
    birthdayPage.style.display = "block";

    ++birthdayLoadRequestId;
    selectedBirthdayMonth = null;
    selectedBirthdayEmployees = [];
    birthdayEmployees = [];
    birthdaySourceName = "";

    factoryBirthdayButton?.classList.remove("active");
    headOfficeBirthdayButton?.classList.add("active");

    if (birthdayExportActions) birthdayExportActions.style.display = "none";
    if (birthdayMonths) {
        birthdayMonths.style.display = "none";
        birthdayMonths.querySelectorAll("button").forEach(button =>
            button.classList.remove("active")
        );
    }

    loadBirthdayEmployees("headoffice");
}

if (birthdayButton) {
    birthdayButton.addEventListener("click", openBirthdayPage);
}

if (birthdayBackButton) {
    birthdayBackButton.addEventListener("click", () => {
        birthdayPage.style.display = "none";
        listPage.style.display = "block";
        adminButton.style.removeProperty("display");
        document.getElementById("appTitle").style.display = "";
        departmentSection.style.display = "block";
        employeeList.style.display = "block";
    });
}

if (birthdayMonths) {
    birthdayMonths.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            birthdayMonths.querySelectorAll("button").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            showBirthdayEmployees(button.dataset.month);
        });
    });
}

/* =========================
   DESIGNATION FILTER
========================= */

const designationFilter =
    document.getElementById("designationFilter");

const bloodGroupFilter = document.getElementById("bloodGroupFilter");
const departmentFilter = document.getElementById("departmentFilter");

if (designationFilter) {

    designationFilter.addEventListener(
        "change",
        function() {

            const selectedDesignation =
                this.value;
            const selectedBloodGroup = bloodGroupFilter ? bloodGroupFilter.value : "";
            const selectedDepartment = departmentFilter ? departmentFilter.value : "";

            const searchText =
                searchInput.value
                    .toLowerCase()
                    .trim();

            const filtered =
                employees.filter(employee => {

                    const matchesDesignation =
                        !selectedDesignation ||
                        normalizeDesignation(
                            employee.designation
                        ) === selectedDesignation;

                    const text =
                        `${employee.employee_name || ""} ${employee.employee_name_bangla || ""} ` +
                        `${employee.employee_no || ""} ` +
                        `${employee.company || ""} ` +
                        `${employee.department || ""} ` +
                        `${employee.designation || ""}`;

                    const matchesSearch =
                        !searchText ||
                        text.toLowerCase()
                            .includes(searchText);

                    const matchesBloodGroup =
                        !selectedBloodGroup ||
                        String(employee.blood_group || "").trim().toUpperCase() === selectedBloodGroup;

                    return matchesDesignation &&
                    matchesBloodGroup &&
                    (!selectedDepartment ||
                        String(employee.department || "Other").trim().toLowerCase() === selectedDepartment.toLowerCase()) &&
                    matchesSearch;
                });

            showEmployees(filtered);

        }
    );

}


/* =========================
   ADD / EDIT EMPLOYEES
========================= */

function setupEmployeeForm(config) {
    const button = document.getElementById(config.buttonId);
    const form = document.getElementById(config.formId);
    const saveButton = document.getElementById(config.saveId);
    const editButton = document.getElementById(config.editId);
    const status = document.getElementById(config.statusId);
    const field = suffix => document.getElementById(config.prefix + suffix);

    if (!button || !form || !saveButton || !editButton || !status) return;

    const privateFieldSuffixes = ["PersonalNo", "Nid", "Tin", "BankName", "AccountNo"];
    function applyPrivateFieldAccess(isAdmin) {
        privateFieldSuffixes.forEach(suffix => {
            const input = field(suffix);
            if (!input) return;
            input.readOnly = !isAdmin;
            if (!isAdmin) input.value = "";
        });
    }

    let editingEmployeeNo = null;
    let lastSavedEmployee = null;

    button.addEventListener("click", async function() {
        if (!(await verifyEmployeeManagementAccess())) {
            setEmployeeAdminPanelVisible(false);
            alert("Authorized Employee Management account required.");
            return;
        }

        setEmployeeAdminPanelVisible(true);
        const opening = form.style.display === "none";
        if (opening && editingEmployeeNo === null) {
            privateFieldSuffixes.forEach(suffix => {
                const input = field(suffix);
                if (input) input.readOnly = false;
            });
        }
        form.style.display = opening ? "block" : "none";
        button.textContent = opening ? config.closeLabel : config.openLabel;
    });

    editButton.addEventListener("click", async function() {
        if (!(await verifyEmployeeManagementAccess())) {
            setEmployeeAdminPanelVisible(false);
            alert("Authorized Employee Management account required.");
            return;
        }
        const isAdmin = await verifyEmployeeAdminAccess();
        if (!lastSavedEmployee) return;

        const employee = lastSavedEmployee;
        const values = {
            Name: employee.employee_name,
            Designation: employee.designation,
            Company: employee.company,
            No: employee.employee_no,
            Department: employee.department,
            OfficialNo: employee.phone_official,
            PersonalNo: employee.personal_no,
            Email: employee.email_official,
            Pabx: employee.pabx_number,
            BloodGroup: employee.blood_group,
            JoiningDate: employee.joining_date,
            Birthday: employee.birthday_text,
            Nid: employee.nid,
            Tin: employee.tin_no,
            BankName: employee.bank_name,
            AccountNo: employee.account_no
        };

        Object.entries(values).forEach(([suffix, value]) => {
            const input = field(suffix);
            if (input) input.value = value == null ? "" : String(value);
        });

        applyPrivateFieldAccess(isAdmin);
        editingEmployeeNo = String(employee.employee_no);
        saveButton.textContent = "Update Employee";
        status.textContent = "Edit the details, then select Update Employee to save changes.";
        form.style.display = "block";
        button.textContent = config.closeLabel;
        saveButton.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    saveButton.addEventListener("click", async function() {
        if (!(await verifyEmployeeManagementAccess())) {
            setEmployeeAdminPanelVisible(false);
            alert("Authorized Employee Management account required.");
            return;
        }

        const read = suffix => {
            const input = field(suffix);
            return input ? input.value.trim() : "";
        };

        const employeeName = read("Name");
        const employeeNo = read("No");

        if (!employeeName) {
            alert("Employee Name is required.");
            return;
        }
        if (!employeeNo) {
            alert("Employee ID is required.");
            return;
        }
        if (!accessToken) {
            alert("Please login first.");
            return;
        }

        const isEditing = editingEmployeeNo !== null;
        const isAdmin = await verifyEmployeeAdminAccess();
        const payload = {
            employee_name: employeeName,
            designation: read("পদবি"),
            company: read("Company"),
            employee_no: isEditing ? editingEmployeeNo : employeeNo,
            department: read("বিভাগ"),
            phone_official: read("OfficialNo"),
            personal_no: read("PersonalNo"),
            email_official: read("Email"),
            pabx_number: read("Pabx"),
            blood_group: read("BloodGroup"),
            joining_date: read("JoiningDate") || null,
            birthday_text: read("Birthday"),
            nid: read("Nid"),
            tin_no: read("Tin"),
            bank_name: read("BankName"),
            account_no: read("AccountNo")
        };

        if (!isAdmin) {
            delete payload.personal_no;
            delete payload.date_of_birth;
            delete payload.nid;
            delete payload.tin_no;
            delete payload.bank_name;
            delete payload.account_no;
        }

        saveButton.disabled = true;
        saveButton.textContent = isEditing ? "Updating..." : "সংরক্ষণ করা হচ্ছে...";
        status.textContent = isEditing ? "Updating employee..." : "Saving employee...";

        try {
            const response = await fetch(
                `${SUPABASE_URL}/functions/v1/admin-employee-save`,
                {
                    method: "POST",
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        action: isEditing ? "update" : "create",
                        source: config.source,
                        employee_no: isEditing ? editingEmployeeNo : employeeNo,
                        employee: Object.fromEntries(
                            Object.entries(payload).filter(([key]) => key !== "employee_no")
                        )
                    })
                }
            );
            const responseText = await response.text();
            let data = null;
            try {
                data = responseText ? JSON.parse(responseText) : null;
            } catch (_) {
                data = { message: responseText };
            }

            if (!response.ok) {
                throw new Error(
                    data?.message || data?.details || data?.hint ||
                    data?.error || responseText || "Employee could not be saved."
                );
            }

            const saved = data?.employee;
            lastSavedEmployee = saved && saved.employee_no
                ? saved
                : { ...payload };
            editingEmployeeNo = null;

            editButton.hidden = false;
            editButton.style.display = "block";
            status.textContent = isEditing
                ? "Employee updated successfully in Supabase."
                : "Employee added successfully to " + config.label + ".";

            await loadEmployees(config.source);
            await loadEmployeeSelect();
        } catch (error) {
            console.error(config.label + " employee save error:", error);
            status.textContent = "Error: " + error.message;
            alert("Employee could not be saved:\n\n" + error.message);
        } finally {
            saveButton.disabled = false;
            saveButton.textContent = editingEmployeeNo
                ? "Update Employee"
                : "Save Employee";
        }
    });
}

setupEmployeeForm({
    source: "headoffice",
    label: "Head Office",
    prefix: "newEmployee",
    buttonId: "showAddEmployeeButton",
    formId: "addEmployeeForm",
    saveId: "saveNewEmployeeButton",
    editId: "editLastSavedEmployeeButton",
    statusId: "addEmployeeStatus",
    openLabel: "+ Add New Employee",
    closeLabel: "− Close Add Employee"
});

setupEmployeeForm({
    source: "factory",
    label: "Factory",
    prefix: "factoryNewEmployee",
    buttonId: "showAddFactoryEmployeeButton",
    formId: "addFactoryEmployeeForm",
    saveId: "saveNewFactoryEmployeeButton",
    editId: "editLastSavedFactoryEmployeeButton",
    statusId: "addFactoryEmployeeStatus",
    openLabel: "+ Add New Employee (Factory)",
    closeLabel: "− Close Factory Form"
});




/* HEAD OFFICE LAYOUT - DYNAMIC LAYOUTS, ADMIN MANAGEMENT AND IMAGE ZOOM */

(function () {

    "use strict";

    const button = document.getElementById("headOfficeLayoutButton");
    const page = document.getElementById("headOfficeLayoutPage");
    const backButton = document.getElementById("headOfficeLayoutBackButton");
    const floorCards = document.getElementById("headOfficeLayoutFloorCards");
    const slots = document.getElementById("headOfficeLayoutSlots");
    const slotsTitle = document.getElementById("headOfficeLayoutSlotsTitle");
    const slotGrid = document.getElementById("headOfficeLayoutSlotGrid");
    const addButton = document.getElementById("headOfficeLayoutAddButton");
    const manageStatus = document.getElementById("headOfficeLayoutManageStatus");
    const viewer = document.getElementById("headOfficeLayoutViewer");
    const floorTitle = document.getElementById("headOfficeLayoutFloorTitle");
    const status = document.getElementById("headOfficeLayoutStatus");
    const preview = document.getElementById("headOfficeLayoutPreview");
    const download = document.getElementById("headOfficeLayoutDownload");
    const backToFloors = document.getElementById("headOfficeLayoutBackToFloors");
    const backToSlots = document.getElementById("headOfficeLayoutBackToSlots");
    const adminPanel = document.getElementById("headOfficeLayoutAdminPanel");
    const fileInput = document.getElementById("headOfficeLayoutFile");
    const uploadButton = document.getElementById("headOfficeLayoutUploadButton");
    const uploadStatus = document.getElementById("headOfficeLayoutUploadStatus");
    const dashboard = document.getElementById("departmentSection");
    const appTitle = document.getElementById("appTitle");
    const bottomLogo = document.getElementById("homeBottomLogo");
    const employeeList = document.getElementById("employeeList");
    const adminButton = document.getElementById("adminButton");

    if (!button || !page || !backButton || !floorCards || !slots || !viewer) return;

    const bucket = "head-office-layouts";
    const manifestPath = "_layout-index.json";

    let layoutManifest = null;
    let selectedFloor = null;
    let selectedLayout = null;
    let navigationRequest = 0;

    function defaultManifest() {
        return {
            version: 1,
            floors: {
                "8th-floor": [
                    { id: "layout-1", name: "Layout 1", object: "8th-floor-layout" }
                ],
                "6th-floor": [
                    { id: "layout-1", name: "Layout 1", object: "6th-floor-layout" }
                ]
            }
        };
    }

    function manifestUrl() {
        return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${manifestPath}`;
    }

    async function loadManifest() {
        const response = await fetch(manifestUrl() + "?v=" + Date.now(), {
            cache: "no-store"
        });

        if (!response.ok) {
            layoutManifest = defaultManifest();
            return layoutManifest;
        }

        const data = await response.json();

        if (!data || !data.floors || typeof data.floors !== "object") {
            throw new Error("Layout index-এর তথ্য সঠিক নয়।");
        }

        const fallback = defaultManifest();

        for (const floor of ["8th-floor", "6th-floor"]) {
            if (!Array.isArray(data.floors[floor])) {
                data.floors[floor] = fallback.floors[floor];
            }

            data.floors[floor] = data.floors[floor].filter(item =>
                item &&
                typeof item.id === "string" &&
                /^[a-zA-Z0-9_-]+$/.test(item.id) &&
                typeof item.name === "string" &&
                typeof item.object === "string" &&
                /^[a-zA-Z0-9_-]+$/.test(item.object)
            );
        }

        layoutManifest = data;
        return layoutManifest;
    }

    function layoutsFor(floor) {
        if (!layoutManifest) layoutManifest = defaultManifest();
        return layoutManifest.floors[floor] || [];
    }

    function objectPathFor(layout) {
        return layout.object;
    }

    function publicUrlFor(layout) {
        return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${encodeURIComponent(objectPathFor(layout))}`;
    }

    async function saveManifest() {
        const isAdmin = await verifyEmployeeAdminAccess();

        if (!isAdmin || !accessToken) {
            throw new Error("Admin Login প্রয়োজন।");
        }

        const response = await fetch(
            `${SUPABASE_URL}/storage/v1/object/${bucket}/${manifestPath}`,
            {
                method: "POST",
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken,
                    "Content-Type": "application/json",
                    "x-upsert": "true"
                },
                body: JSON.stringify(layoutManifest, null, 2)
            }
        );

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || error.error || response.status);
        }
    }

    function showDashboard() {
        navigationRequest++;

        const corporateBadge = document.querySelector("#dashboardTopActions .welcome-badge");
        if (corporateBadge) corporateBadge.style.removeProperty("display");
        const modeButton = document.getElementById("dekkoThemeToggle");
        if (modeButton) modeButton.style.removeProperty("display");
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.removeProperty("display");

        page.style.display = "none";
        if (dashboard) dashboard.style.display = "";
        if (appTitle) appTitle.style.removeProperty("display");
        if (bottomLogo) bottomLogo.style.display = "";
        if (employeeList) employeeList.style.display = "";
        if (adminButton) adminButton.style.removeProperty("display");

        window.scrollTo(0, 0);
    }

    function showLayoutPage() {
        navigationRequest++;

        const corporateBadge = document.querySelector("#dashboardTopActions .welcome-badge");
        if (corporateBadge) corporateBadge.style.setProperty("display", "none", "important");
        const modeButton = document.getElementById("dekkoThemeToggle");
        if (modeButton) modeButton.style.setProperty("display", "none", "important");
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.setProperty("display", "none", "important");

        if (dashboard) dashboard.style.display = "none";
        if (appTitle) appTitle.style.setProperty("display", "none", "important");
        if (bottomLogo) bottomLogo.style.display = "none";
        if (employeeList) employeeList.style.display = "none";
        if (adminButton) adminButton.style.setProperty("display", "none", "important");

        page.style.display = "block";
        floorCards.style.display = "grid";
        slots.style.display = "none";
        viewer.style.display = "none";

        if (addButton) addButton.style.display = "none";
        if (manageStatus) manageStatus.textContent = "";

        selectedFloor = null;
        selectedLayout = null;
        window.scrollTo(0, 0);
    }

    function extensionForType(type) {
        if (type === "image/png") return ".png";
        if (type === "image/jpeg") return ".jpg";
        if (type === "application/pdf") return ".pdf";
        return "";
    }

    async function checkLayout(layout) {
        const url = publicUrlFor(layout);

        try {
            const response = await fetch(url, {
                method: "HEAD",
                cache: "no-store"
            });

            if (!response.ok) return { available: false, type: "" };

            return {
                available: true,
                type: (response.headers.get("content-type") || "")
                    .split(";")[0].trim().toLowerCase()
            };
        } catch (error) {
            console.error("Layout availability check failed:", error);
            return { available: false, type: "" };
        }
    }

    function renderLayoutCards(floor, availability, isAdmin) {
        if (!slotGrid) return;

        slotGrid.replaceChildren();

        layoutsFor(floor).forEach(layout => {
            const item = document.createElement("div");
            item.className = "head-office-layout-slot-item";

            const card = document.createElement("button");
            card.type = "button";
            card.className = "head-office-layout-slot-card";
            card.dataset.layout = layout.id;

            const icon = document.createElement("span");
            icon.className = "head-office-layout-slot-icon";
            icon.textContent = "📐";

            const title = document.createElement("span");
            title.className = "head-office-layout-slot-title";
            title.textContent = layout.name;

            const subtitle = document.createElement("span");
            subtitle.className = "head-office-layout-slot-subtitle";
            subtitle.textContent = availability[layout.id]
                ? "Available · View Seating Plan"
                : "Not uploaded yet · Admin can upload";

            card.classList.toggle("is-available", !!availability[layout.id]);
            card.append(icon, title, subtitle);
            item.appendChild(card);

            if (isAdmin) {
                const rename = document.createElement("button");
                rename.type = "button";
                rename.className = "head-office-layout-rename-button";
                rename.dataset.renameLayout = layout.id;
                rename.textContent = "Rename";
                item.appendChild(rename);
            }

            slotGrid.appendChild(item);
        });
    }

    async function openFloor(floor) {
        if (!["8th-floor", "6th-floor"].includes(floor)) return;

        const requestId = ++navigationRequest;

        selectedFloor = floor;
        selectedLayout = null;

        floorCards.style.display = "none";
        viewer.style.display = "none";
        slots.style.display = "block";

        slotsTitle.textContent = floor === "8th-floor"
            ? "8th Floor — Select a Layout"
            : "6th Floor — Select a Layout";

        if (manageStatus) manageStatus.textContent = "";
        if (addButton) addButton.style.display = "none";
        if (slotGrid) slotGrid.replaceChildren();

        try {
            const isAdmin = await verifyEmployeeAdminAccess();

            if (requestId !== navigationRequest || selectedFloor !== floor) return;

            if (addButton) addButton.style.display = isAdmin ? "inline-block" : "none";

            await loadManifest();

            if (requestId !== navigationRequest || selectedFloor !== floor) return;

            const layouts = layoutsFor(floor);
            const results = await Promise.all(layouts.map(async layout => ({
                id: layout.id,
                result: await checkLayout(layout)
            })));

            if (requestId !== navigationRequest || selectedFloor !== floor) return;

            const availability = {};
            results.forEach(item => {
                availability[item.id] = item.result.available;
            });

            renderLayoutCards(floor, availability, isAdmin);
        } catch (error) {
            console.error("Opening floor failed:", error);
            if (manageStatus) manageStatus.textContent =
                "Layout তালিকা লোড করা যায়নি। Internet Connection পরীক্ষা করুন।";
        }

        window.scrollTo(0, 0);
    }

    function attachImageZoom(img) {
        const viewport = document.createElement("div");
        viewport.className = "head-office-zoom-viewport";
        viewport.setAttribute("aria-label", "Layout image. Pinch to zoom and drag to move.");

        const controls = document.createElement("div");
        controls.className = "head-office-zoom-controls";

        const zoomOut = document.createElement("button");
        zoomOut.type = "button";
        zoomOut.textContent = "−";
        zoomOut.setAttribute("aria-label", "Zoom out");

        const zoomIn = document.createElement("button");
        zoomIn.type = "button";
        zoomIn.textContent = "+";
        zoomIn.setAttribute("aria-label", "Zoom in");

        const reset = document.createElement("button");
        reset.type = "button";
        reset.textContent = "Reset";
        reset.setAttribute("aria-label", "Reset zoom");

        controls.append(zoomOut, zoomIn, reset);
        img.className = "head-office-zoom-image";
        viewport.appendChild(img);
        preview.append(controls, viewport);

        let scale = 1;
        let x = 0;
        let y = 0;
        const pointers = new Map();
        const tapCandidates = new Map();
        let pinchStart = null;
        let lastTap = null;

        function render() {
            img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
            viewport.classList.toggle("is-zoomed", scale > 1);
        }

        function changeScale(next) {
            scale = Math.max(1, Math.min(6, next));
            if (scale === 1) {
                x = 0;
                y = 0;
            }
            render();
        }

        zoomIn.addEventListener("click", () => changeScale(scale + 0.5));
        zoomOut.addEventListener("click", () => changeScale(scale - 0.5));
        reset.addEventListener("click", () => changeScale(1));

        viewport.addEventListener("pointerdown", event => {
            event.preventDefault();
            viewport.setPointerCapture(event.pointerId);
            pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

            if (pointers.size === 1) {
                tapCandidates.set(event.pointerId, {
                    x: event.clientX,
                    y: event.clientY,
                    time: Date.now()
                });
                pinchStart = {
                    x: event.clientX,
                    y: event.clientY,
                    offsetX: x,
                    offsetY: y
                };
            } else {
                tapCandidates.clear();
                if (pointers.size === 2) {
                    const points = Array.from(pointers.values());
                    pinchStart = {
                        distance: Math.hypot(
                            points[0].x - points[1].x,
                            points[0].y - points[1].y
                        ),
                        scale
                    };
                }
            }
        });

        viewport.addEventListener("pointermove", event => {
            if (!pointers.has(event.pointerId)) return;

            pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

            const tap = tapCandidates.get(event.pointerId);
            if (tap && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 10) {
                tapCandidates.delete(event.pointerId);
            }

            if (pointers.size === 2 && pinchStart) {
                const points = Array.from(pointers.values());
                const distance = Math.hypot(
                    points[0].x - points[1].x,
                    points[0].y - points[1].y
                );
                changeScale(pinchStart.scale * distance / Math.max(1, pinchStart.distance));
            } else if (pointers.size === 1 && pinchStart && scale > 1) {
                x = pinchStart.offsetX + event.clientX - pinchStart.x;
                y = pinchStart.offsetY + event.clientY - pinchStart.y;
                render();
            }
        });

        function releasePointer(event) {
            const tap = tapCandidates.get(event.pointerId);
            tapCandidates.delete(event.pointerId);

            if (
                event.type === "pointerup" &&
                tap &&
                pointers.size === 1 &&
                Date.now() - tap.time < 300
            ) {
                const now = Date.now();
                const distance = lastTap
                    ? Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y)
                    : Infinity;

                if (lastTap && now - lastTap.time < 320 && distance < 30) {
                    changeScale(scale > 1 ? 1 : 2);
                    lastTap = null;
                } else {
                    lastTap = {
                        time: now,
                        x: event.clientX,
                        y: event.clientY
                    };
                }
            }

            pointers.delete(event.pointerId);
            pinchStart = null;

            if (pointers.size === 1) {
                const point = Array.from(pointers.values())[0];
                pinchStart = {
                    x: point.x,
                    y: point.y,
                    offsetX: x,
                    offsetY: y
                };
            }
        }

        viewport.addEventListener("pointerup", releasePointer);
        viewport.addEventListener("pointercancel", releasePointer);

        render();
    }

    async function openSelectedLayout(layoutId) {
        if (!selectedFloor) return;

        const floor = selectedFloor;
        const layout = layoutsFor(floor).find(item => item.id === layoutId);
        if (!layout) return;

        const requestId = ++navigationRequest;
        selectedLayout = layoutId;

        slots.style.display = "none";
        viewer.style.display = "block";

        floorTitle.textContent =
            (floor === "8th-floor" ? "8th Floor" : "6th Floor") + " — " + layout.name;

        status.textContent = "Loading layout...";
        preview.replaceChildren();
        download.style.display = "none";
        download.removeAttribute("href");

        if (uploadStatus) uploadStatus.textContent = "";

        try {
            const isAdmin = await verifyEmployeeAdminAccess();

            if (requestId !== navigationRequest ||
                selectedFloor !== floor ||
                selectedLayout !== layoutId) return;

            if (adminPanel) adminPanel.style.display = isAdmin ? "block" : "none";

            const result = await checkLayout(layout);

            if (requestId !== navigationRequest ||
                selectedFloor !== floor ||
                selectedLayout !== layoutId) return;

            if (!result.available) {
                status.textContent = "এই Layout এখনো Upload করা হয়নি।";
                return;
            }

            const contentType = result.type;
            const publicUrl = publicUrlFor(layout);
            const previewUrl = publicUrl + "?v=" + Date.now();
            const extension = extensionForType(contentType);
            const fileName = objectPathFor(layout) + extension;

            if (contentType === "image/png" || contentType === "image/jpeg") {
                const img = document.createElement("img");
                img.src = previewUrl;
                img.alt = floorTitle.textContent;
                attachImageZoom(img);
            } else if (contentType === "application/pdf") {
                const frame = document.createElement("iframe");
                frame.src = previewUrl;
                frame.title = floorTitle.textContent;
                frame.loading = "lazy";
                preview.appendChild(frame);
            } else {
                status.textContent =
                    "এই ফাইলের Format সমর্থিত নয়। PNG, JPG অথবা PDF প্রয়োজন।";
                return;
            }

            status.textContent =
                "Layout প্রস্তুত। Image হলে pinch, drag ও double-tap ব্যবহার করুন।";

            download.href = publicUrl + "?download=" + encodeURIComponent(fileName);
            download.download = fileName;
            download.style.display = "inline-block";

        } catch (error) {
            if (requestId !== navigationRequest ||
                selectedFloor !== floor ||
                selectedLayout !== layoutId) return;

            console.error("Head Office Layout loading failed:", error);
            status.textContent =
                "Layout লোড করা যায়নি। Internet Connection পরীক্ষা করুন।";
        }

        if (requestId === navigationRequest &&
            selectedFloor === floor &&
            selectedLayout === layoutId) {
            window.scrollTo(0, 0);
        }
    }

    async function addNewLayout() {
        if (!selectedFloor) return;

        const current = layoutsFor(selectedFloor);
        const proposed = window.prompt(
            "নতুন Layout-এর নাম লিখুন:",
            "Layout " + (current.length + 1)
        );

        if (proposed === null) return;

        const name = proposed.trim().slice(0, 60);

        if (!name) {
            if (manageStatus) manageStatus.textContent =
                "Layout-এর নাম খালি রাখা যাবে না।";
            return;
        }

        if (current.some(item => item.name.toLowerCase() === name.toLowerCase())) {
            if (manageStatus) manageStatus.textContent =
                "এই নামে Layout আগে থেকেই আছে।";
            return;
        }

        try {
            const isAdmin = await verifyEmployeeAdminAccess();

            if (!isAdmin || !accessToken) {
                throw new Error("Admin Login প্রয়োজন।");
            }

            const id = "layout-" + Date.now().toString(36);

            const newLayout = {
                id,
                name,
                object: selectedFloor + "-" + id
            };

            current.push(newLayout);

            if (manageStatus) manageStatus.textContent =
                "নতুন Layout সংরক্ষণ হচ্ছে...";

            try {
                await saveManifest();
            } catch (error) {
                current.pop();
                throw error;
            }

            if (manageStatus) manageStatus.textContent =
                "নতুন Layout যোগ হয়েছে।";

            await openFloor(selectedFloor);
        } catch (error) {
            console.error("Adding layout failed:", error);
            if (manageStatus) manageStatus.textContent =
                "Layout যোগ করা যায়নি: " + error.message;
        }
    }

    async function renameLayout(layoutId) {
        if (!selectedFloor) return;

        const current = layoutsFor(selectedFloor);
        const layout = current.find(item => item.id === layoutId);
        if (!layout) return;

        const proposed = window.prompt("Layout-এর নতুন নাম লিখুন:", layout.name);
        if (proposed === null) return;

        const name = proposed.trim().slice(0, 60);

        if (!name) {
            if (manageStatus) manageStatus.textContent =
                "Layout-এর নাম খালি রাখা যাবে না।";
            return;
        }

        if (current.some(item =>
            item.id !== layoutId &&
            item.name.toLowerCase() === name.toLowerCase()
        )) {
            if (manageStatus) manageStatus.textContent =
                "এই নামে অন্য Layout আছে।";
            return;
        }

        try {
            const isAdmin = await verifyEmployeeAdminAccess();

            if (!isAdmin || !accessToken) {
                throw new Error("Admin Login প্রয়োজন।");
            }

            const oldName = layout.name;
            layout.name = name;

            try {
                if (manageStatus) manageStatus.textContent = "নাম সংরক্ষণ হচ্ছে...";
                await saveManifest();
            } catch (error) {
                layout.name = oldName;
                throw error;
            }

            if (manageStatus) manageStatus.textContent =
                "Layout-এর নাম পরিবর্তন হয়েছে।";

            renderLayoutCards(selectedFloor, {}, true);

        } catch (error) {
            console.error("Renaming layout failed:", error);
            if (manageStatus) manageStatus.textContent =
                "নাম পরিবর্তন করা যায়নি: " + error.message;
        }
    }

    async function uploadSelectedLayout() {
        if (!selectedFloor || !selectedLayout ||
            !fileInput || !uploadButton || !uploadStatus) return;

        const floor = selectedFloor;
        const layoutId = selectedLayout;
        const layout = layoutsFor(floor).find(item => item.id === layoutId);

        if (!layout) return;

        const file = fileInput.files && fileInput.files[0];

        const isCurrentUpload = () =>
            selectedFloor === floor &&
            selectedLayout === layoutId &&
            viewer.style.display !== "none";

        if (!file) {
            uploadStatus.textContent =
                "প্রথমে একটি PNG, JPG অথবা PDF ফাইল নির্বাচন করুন।";
            return;
        }

        const allowedTypes = ["image/png", "image/jpeg", "application/pdf"];

        if (!allowedTypes.includes(file.type)) {
            uploadStatus.textContent =
                "শুধু PNG, JPG অথবা PDF ফাইল Upload করা যাবে।";
            return;
        }

        if (file.size > 15 * 1024 * 1024) {
            uploadStatus.textContent =
                "ফাইলের সাইজ সর্বোচ্চ 15 MB হতে পারবে।";
            return;
        }

        uploadButton.disabled = true;
        uploadStatus.textContent = "Admin পরিচয় যাচাই হচ্ছে...";

        try {
            const isAdmin = await verifyEmployeeAdminAccess();

            if (!isAdmin || !accessToken) {
                if (isCurrentUpload()) {
                    uploadStatus.textContent =
                        "Upload অনুমোদিত নয়। Admin Login করুন।";
                }
                return;
            }

            if (isCurrentUpload()) {
                uploadStatus.textContent = "Layout Upload হচ্ছে...";
            }

            const objectPath = objectPathFor(layout);
            const uploadUrl =
                `${SUPABASE_URL}/storage/v1/object/${bucket}/${encodeURIComponent(objectPath)}`;

            const response = await fetch(uploadUrl, {
                method: "POST",
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken,
                    "Content-Type": file.type,
                    "x-upsert": "true"
                },
                body: file
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                console.error("Head Office Layout upload failed:", error);

                if (isCurrentUpload()) {
                    uploadStatus.textContent =
                        "Upload ব্যর্থ: " +
                        (error.message || error.error || response.status);
                }
                return;
            }

            if (fileInput.files && fileInput.files[0] === file) {
                fileInput.value = "";
            }

            if (isCurrentUpload()) {
                uploadStatus.textContent =
                    "Upload সফল। Layout আপডেট হচ্ছে...";

                await openSelectedLayout(layoutId);

                if (isCurrentUpload()) {
                    uploadStatus.textContent =
                        "Layout সফলভাবে Upload / Replace হয়েছে।";
                }
            }

        } catch (error) {
            console.error("Head Office Layout upload error:", error);

            if (isCurrentUpload()) {
                uploadStatus.textContent =
                    "Upload করা যায়নি: " + error.message;
            }

        } finally {
            uploadButton.disabled = false;
        }
    }

    button.addEventListener("click", showLayoutPage);
    backButton.addEventListener("click", showDashboard);

    if (uploadButton) {
        uploadButton.addEventListener("click", uploadSelectedLayout);
    }

    if (addButton) {
        addButton.addEventListener("click", addNewLayout);
    }

    floorCards.addEventListener("click", event => {
        const card = event.target.closest("[data-floor]");
        if (card) openFloor(card.dataset.floor);
    });

    slots.addEventListener("click", event => {
        const renameButton = event.target.closest("[data-rename-layout]");

        if (renameButton) {
            event.stopPropagation();
            renameLayout(renameButton.dataset.renameLayout);
            return;
        }

        const card = event.target.closest("[data-layout]");
        if (card) openSelectedLayout(card.dataset.layout);
    });

    if (backToFloors) {
        backToFloors.addEventListener("click", () => {
            navigationRequest++;
            slots.style.display = "none";
            floorCards.style.display = "grid";
            selectedFloor = null;
            selectedLayout = null;
            window.scrollTo(0, 0);
        });
    }

    if (backToSlots) {
        backToSlots.addEventListener("click", () => {
            navigationRequest++;
            viewer.style.display = "none";
            slots.style.display = "block";
            selectedLayout = null;
            window.scrollTo(0, 0);
        });
    }

})();


/* ORGANOGRAM PAGE - BLANK WHITE PAGE */
(function () {
    const button = document.getElementById("organogramButton");
    const page = document.getElementById("organogramPage");
    const backButton = document.getElementById("organogramBackButton");
    const dashboard = document.getElementById("departmentSection");
    const appTitle = document.getElementById("appTitle");
    const bottomLogo = document.getElementById("homeBottomLogo");
    const employeeList = document.getElementById("employeeList");
    const adminButton = document.getElementById("adminButton");

    if (!button || !page || !backButton) return;

    button.addEventListener("click", function () {
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.setProperty("display", "none", "important");

        const modeButton = document.getElementById("dekkoThemeToggle");
        if (modeButton) modeButton.style.setProperty("display", "none", "important");

        if (dashboard) dashboard.style.display = "none";
        if (appTitle) appTitle.style.setProperty("display", "none", "important");
        if (bottomLogo) bottomLogo.style.display = "none";
        if (employeeList) employeeList.style.display = "none";
        if (adminButton) adminButton.style.setProperty("display", "none", "important");
        page.style.display = "block";
        page.style.background = "#fff";
        page.style.minHeight = "100vh";
    });

    backButton.addEventListener("click", function () {
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.removeProperty("display");

        const modeButton = document.getElementById("dekkoThemeToggle");
        if (modeButton) modeButton.style.removeProperty("display");

        page.style.display = "none";
        if (dashboard) dashboard.style.display = "";
        if (appTitle) appTitle.style.removeProperty("display");
        if (bottomLogo) bottomLogo.style.display = "";
        if (employeeList) employeeList.style.display = "";
        if (adminButton) adminButton.style.removeProperty("display");
    });
})();



/* HOLIDAY CALENDAR PAGE NAVIGATION */
(function () {
    const button = document.getElementById("holidayCalendarButton");
    const page = document.getElementById("holidayCalendarPage");
    const backButton = document.getElementById("holidayCalendarBackButton");
    const dashboard = document.getElementById("departmentSection");
    const appTitle = document.getElementById("appTitle");
    const bottomLogo = document.getElementById("homeBottomLogo");
    const employeeList = document.getElementById("employeeList");
    const adminButton = document.getElementById("adminButton");

    if (!button || !page || !backButton) return;

    button.addEventListener("click", function () {
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.setProperty("display", "none", "important");

        if (dashboard) dashboard.style.display = "none";
        if (appTitle) appTitle.style.setProperty("display", "none", "important");
        if (bottomLogo) bottomLogo.style.display = "none";
        if (employeeList) employeeList.style.display = "none";
        if (adminButton) adminButton.style.setProperty("display", "none", "important");

        page.style.display = "block";
        window.scrollTo(0, 0);
    });

    backButton.addEventListener("click", function () {
        const welcomeContainer = document.getElementById("welcomeContainer");
        if (welcomeContainer) welcomeContainer.style.removeProperty("display");

        page.style.display = "none";
        if (dashboard) dashboard.style.display = "";
        if (appTitle) appTitle.style.removeProperty("display");
        if (bottomLogo) bottomLogo.style.display = "";
        if (employeeList) employeeList.style.display = "";
        if (adminButton) adminButton.style.removeProperty("display");
        window.scrollTo(0, 0);
    });
})();

/* SALARY MANAGEMENT - ADMIN ONLY */
(function () {
    "use strict";

    const ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";

    document.addEventListener("DOMContentLoaded", function () {
        const $ = id => document.getElementById(id);
        const salaryButton = $("salaryButton");
        const salaryPage = $("salaryPage");
        const salaryStatus = $("salaryStatus");
        const management = $("salaryManagement");
        const loginButton = $("salaryLoginButton");
        const employeeSelect = $("salaryEmployee");
        const slipEmployee = $("paySlipEmployee");
        const monthInput = $("salaryMonth");
        const slipMonth = $("paySlipMonth");
        const slipPaymentMethod = $("paySlipPaymentMethod");
        const saveStatus = $("salarySaveStatus");
        const slipResult = $("paySlipResult");
        const slipSearchInput = $("paySlipEmployeeSearch");
        const salarySearchInput = $("salaryEmployeeSearch");
        const salarySuggestions = $("salaryEmployeeSuggestions");
        const salarySourcePicker = $("salarySourcePicker");
        const salarySourceWorkspace = $("salarySourceWorkspace");
        const salarySourceBackButton = $("salarySourceBackButton");
        const salarySelectedHeading = $("salarySelectedHeading");
        let activeSalarySource = "headoffice";

        function salaryRecordsTable() {
            return activeSalarySource === "factory"
                ? "salary_records_factory"
                : "salary_records_head_office";
        }

        if (salarySearchInput && employeeSelect && salarySuggestions) {
            function hideSalarySuggestions() {
                salarySuggestions.replaceChildren();
                salarySuggestions.hidden = true;
            }

            salarySearchInput.addEventListener("input", function () {
                const query = salarySearchInput.value.trim().toLowerCase();
                employeeSelect.value = "";
                hideSalarySuggestions();

                if (!query) return;

                const matches = Array.from(employeeSelect.options)
                    .filter(option => {
                        if (!option.value) return false;
                        const employee = employeeInfo.get(option.value);
                        const name = `${employee?.employee_name || ""} ${employee?.employee_name_bangla || ""}`.toLowerCase();
                        const no = String(option.value);
                        return name.includes(query) || no.toLowerCase().includes(query);
                    })
                    .slice(0, 12);

                matches.forEach(option => {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.className = "salary-employee-suggestion";
                    button.setAttribute("role", "option");
                    const employee = employeeInfo.get(option.value);
                    const employeeName = getEmployeeDisplayName(employee);
                    button.textContent = `${option.value} (${employeeName})`;

                    button.addEventListener("click", function () {
                        salarySearchInput.value = option.textContent;
                        employeeSelect.value = option.value;
                        hideSalarySuggestions();
                        employeeSelect.dispatchEvent(new Event("change", {
                            bubbles: true
                        }));
                    });

                    salarySuggestions.appendChild(button);
                });

                salarySuggestions.hidden = matches.length === 0;
            });

            salarySearchInput.addEventListener("keydown", function (event) {
                if (event.key === "Escape") hideSalarySuggestions();
            });

            document.addEventListener("click", function (event) {
                if (!salarySearchInput.contains(event.target) &&
                    !salarySuggestions.contains(event.target)) {
                    hideSalarySuggestions();
                }
            });
        }

        if (slipSearchInput && slipEmployee) {
            const slipSuggestions = $("paySlipEmployeeSuggestions");

            function hideSlipSuggestions() {
                if (!slipSuggestions) return;
                slipSuggestions.replaceChildren();
                slipSuggestions.hidden = true;
            }

            slipSearchInput.addEventListener("input", function () {
                const query = slipSearchInput.value.trim().toLowerCase();
                slipEmployee.value = "";
                hideSlipSuggestions();

                if (!query || !slipSuggestions) return;

                const matches = Array.from(slipEmployee.options)
                    .filter(option => {
                        if (!option.value) return false;
                        const employee = employeeInfo.get(String(option.value));
                        const no = String(option.value).toLowerCase();
                        const name = `${employee?.employee_name || ""} ${employee?.employee_name_bangla || ""}`.toLowerCase();

                        return no.includes(query) || name.includes(query);
                    })
                    .slice(0, 12);

                matches.forEach(option => {
                    const employee = employeeInfo.get(String(option.value));
                    const name = getEmployeeDisplayName(employee);
                    const button = document.createElement("button");

                    button.type = "button";
                    button.className = "salary-employee-suggestion";
                    button.setAttribute("role", "option");
                    button.textContent = `${option.value} (${name})`;

                    button.addEventListener("click", function () {
                        slipSearchInput.value = button.textContent;
                        slipEmployee.value = option.value;
                        hideSlipSuggestions();
                        slipEmployee.dispatchEvent(new Event("change", {
                            bubbles: true
                        }));
                    });

                    slipSuggestions.appendChild(button);
                });

                slipSuggestions.hidden = matches.length === 0;
            });

            slipSearchInput.addEventListener("keydown", function (event) {
                if (event.key === "Escape") hideSlipSuggestions();
            });

            document.addEventListener("click", function (event) {
                if (!slipSearchInput.contains(event.target) &&
                    (!slipSuggestions || !slipSuggestions.contains(event.target))) {
                    hideSlipSuggestions();
                }
            });
        }

        if (!salaryButton || !salaryPage || !management) {
            console.error("Salary HTML elements not found.");
            return;
        }

        const now = new Date();
        const currentMonth = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0")
        ].join("-");

        const previousMonthDate = new Date();
        previousMonthDate.setDate(1);
        previousMonthDate.setMonth(previousMonthDate.getMonth() - 1);
        const previousMonth = [
            previousMonthDate.getFullYear(),
            String(previousMonthDate.getMonth() + 1).padStart(2, "0")
        ].join("-");

        if (monthInput) monthInput.value = currentMonth;
        if (slipMonth) slipMonth.value = previousMonth;

        // Monthly Pay Slip year and month selector
        const paySlipYearSelect = $("paySlipYear");
        const paySlipMonthGrid = $("paySlipMonthGrid");

        if (paySlipYearSelect && paySlipMonthGrid && slipMonth) {
            const currentYear = new Date().getFullYear();
            const isBangla = window.DEKKO_LANGUAGE === "bn";
            const monthNames = isBangla ? [
                "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
                "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
            ] : [
                "January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];

            for (let year = 2011; year <= currentYear + 10; year++) {
                const option = document.createElement("option");
                option.value = String(year);
                option.textContent = isBangla
                    ? String(year).replace(/[0-9]/g, digit => "০১২৩৪৫৬৭৮৯"[Number(digit)])
                    : String(year);
                paySlipYearSelect.appendChild(option);
            }

            const initialYear = Number(slipMonth.value.slice(0, 4));
            const initialMonth = slipMonth.value.slice(5, 7);
            paySlipYearSelect.value = String(
                initialYear >= 2011 && initialYear <= currentYear
                    ? initialYear : currentYear
            );

            monthNames.forEach((name, index) => {
                const monthNumber = String(index + 1).padStart(2, "0");
                const button = document.createElement("button");
                button.type = "button";
                button.className = "payslip-month-button";
                button.textContent = name;
                button.dataset.month = monthNumber;
                button.setAttribute("aria-pressed", "false");

                button.addEventListener("click", function () {
                    slipMonth.value =
                        paySlipYearSelect.value + "-" + monthNumber;
                    updatePaySlipMonthSelection();
                });

                paySlipMonthGrid.appendChild(button);
            });

            function updatePaySlipMonthSelection() {
                const selectedMonth = slipMonth.value.slice(5, 7);
                paySlipMonthGrid.querySelectorAll(".payslip-month-button")
                    .forEach(button => {
                        const selected = button.dataset.month === selectedMonth;
                        button.classList.toggle("selected", selected);
                        button.setAttribute("aria-pressed", String(selected));
                    });
            }

            paySlipYearSelect.addEventListener("change", function () {
                const selectedMonth = slipMonth.value.slice(5, 7) || "01";
                slipMonth.value = paySlipYearSelect.value + "-" + selectedMonth;
                updatePaySlipMonthSelection();
            });

            slipMonth.value =
                paySlipYearSelect.value + "-" +
                (initialMonth || String(new Date().getMonth() + 1).padStart(2, "0"));
            updatePaySlipMonthSelection();
        }

        let employeeNumbers = new Set();
        let employeeInfo = new Map();

        async function checkAdmin() {
            if (!accessToken) throw new Error("Please log in first.");

            const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            });

            if (!response.ok) throw new Error("Session expired. Please log in again.");

            const user = await response.json();
            if (user.id !== ADMIN_UID) {
                throw new Error("This account is not authorized for Salary Management.");
            }
        }

        function apiHeaders() {
            return {
                apikey: SUPABASE_KEY,
                Authorization: "Bearer " + accessToken,
                "Content-Type": "application/json"
            };
        }

        async function loadEmployees() {
            const response = await fetch(
                SUPABASE_URL +
                "/rest/v1/" +
                (activeSalarySource === "factory"
                    ? "employee_directory_factory_public"
                    : "employee_directory_public") +
                "?select=employee_no,employee_name,employee_name_bangla,company,department,designation,joining_date,birthday&order=employee_name.asc",
                { headers: apiHeaders() }
            );

            if (!response.ok) {
                throw new Error("কর্মচারীদের তালিকায় সমস্যা: " + await response.text());
            }

            const employees = await response.json();
            employeeNumbers = new Set();
            employeeInfo = new Map();

            const slipSearch = $("paySlipEmployeeSearch");
            const salarySearch = $("salaryEmployeeSearch");

            [employeeSelect, slipEmployee].forEach(select => {
                if (select) select.replaceChildren(new Option("Select employee", ""));
            });
            if (slipSearch) slipSearch.value = "";
            if (salarySearch) salarySearch.value = "";

            employees.sort((a, b) =>
                String(a.employee_no || "").localeCompare(
                    String(b.employee_no || ""),
                    undefined,
                    { numeric: true, sensitivity: "base" }
                )
            );

            employees.forEach(employee => {
                if (!employee.employee_no) return;

                const no = String(employee.employee_no);
                const name = getEmployeeDisplayName(employee);
                employeeNumbers.add(no);
                employeeInfo.set(no, employee);

                const salaryLabel = [
                    name,
                    no,
                    employee.department || ""
                ].filter(Boolean).join(" — ");

                const slipLabel = `${no} (${name})`;

                if (employeeSelect) {
                    employeeSelect.add(new Option(salaryLabel, no));
                }
if (slipEmployee) {
                    slipEmployee.add(new Option(slipLabel, no));
                }
            });

            if (!employeeNumbers.size) throw new Error("কোনো কর্মচারী পাওয়া যায়নি।");
        }

        document.addEventListener("dekko:languagechange", () => {
            [employeeSelect, slipEmployee].forEach(select => {
                if (!select) return;
                const selectedValue = String(select.value || "");

                Array.from(select.options).forEach(option => {
                    if (!option.value) return;
                    const employee = employeeInfo.get(String(option.value));
                    if (!employee) return;

                    const name = getEmployeeDisplayName(employee);
                    option.textContent = select === slipEmployee
                        ? `${option.value} (${name})`
                        : [name, option.value, employee.department || ""]
                            .filter(Boolean).join(" — ");
                });

                if (selectedValue) select.value = selectedValue;
            });

            if (employeeSelect?.value && salarySearchInput?.value) {
                const option = Array.from(employeeSelect.options)
                    .find(item => item.value === employeeSelect.value);
                if (option) salarySearchInput.value = option.textContent;
            }

            if (slipEmployee?.value && slipSearchInput?.value) {
                const option = Array.from(slipEmployee.options)
                    .find(item => item.value === slipEmployee.value);
                if (option) slipSearchInput.value = option.textContent;
            }

            if (salarySearchInput?.value && !employeeSelect?.value) {
                salarySearchInput.dispatchEvent(new Event("input"));
            }
            if (slipSearchInput?.value && !slipEmployee?.value) {
                slipSearchInput.dispatchEvent(new Event("input"));
            }
        });

        async function initializeSalary() {
            if (salarySummaryView) {
                salarySummaryView.style.setProperty("display", "none", "important");
            }
            management.style.display = "none";
            if (loginButton) loginButton.style.display = "none";
            salaryStatus.textContent = "অ্যাডমিন প্রবেশাধিকার যাচাই করা হচ্ছে...";

            try {
                await checkAdmin();
                management.style.display = "block";
                if (salarySourcePicker) salarySourcePicker.style.display = "grid";
                if (salarySourceWorkspace) salarySourceWorkspace.style.display = "none";
                salaryStatus.textContent = "অ্যাডমিন যাচাই সম্পন্ন। প্রধান কার্যালয় অথবা কারখানা নির্বাচন করুন।";
            } catch (error) {
                salaryStatus.textContent = error.message;
                if (loginButton) loginButton.style.display = "inline-block";
            }
        }

        if (salarySourcePicker) {
            salarySourcePicker.querySelectorAll("[data-salary-source]").forEach(button => {
                button.addEventListener("click", async function () {
                    const source = button.dataset.salarySource;
                    if (!["headoffice", "factory"].includes(source)) return;

                    activeSalarySource = source;
                    const sourceName = source === "factory"
                        ? (window.DEKKO_LANGUAGE === "bn" ? "কারখানা" : "Factory")
                        : (window.DEKKO_LANGUAGE === "bn" ? "প্রধান কার্যালয়" : "Head Office");
                    salaryStatus.textContent = window.DEKKO_LANGUAGE === "bn"
                        ? sourceName + "-এর কর্মচারীদের তথ্য লোড হচ্ছে..."
                        : "Loading " + sourceName + " employee information...";

                    if (salarySourcePicker) salarySourcePicker.style.display = "none";
                    if (salarySourceWorkspace) salarySourceWorkspace.style.display = "block";

                    if (salarySelectedHeading) {
                        salarySelectedHeading.textContent =
                            window.DEKKO_LANGUAGE === "bn"
                                ? (source === "factory" ? "কারখানা" : "প্রধান কার্যালয়") + " বেতন ব্যবস্থাপনা"
                                : (source === "factory" ? "Factory" : "Head Office") + " Salary Management";
                    }

                    salaryStatus.textContent = window.DEKKO_LANGUAGE === "bn"
                        ? sourceName + "-এর কর্মচারীদের তথ্য লোড হচ্ছে..."
                        : "Loading " + sourceName + " employee information...";

                    try {
                        await loadEmployees();
                        salaryStatus.textContent = window.DEKKO_LANGUAGE === "bn"
                            ? "অ্যাডমিন যাচাই সম্পন্ন। " + sourceName + " বেতন ব্যবস্থাপনা প্রস্তুত।"
                            : sourceName + " Salary Management is ready.";
                    } catch (error) {
                        salaryStatus.textContent = error.message;
                    }
                });
            });
        }

        if (salarySourceBackButton) {
            salarySourceBackButton.addEventListener("click", function () {
                if (salarySourceWorkspace) salarySourceWorkspace.style.display = "none";
                if (salarySourcePicker) salarySourcePicker.style.display = "grid";
                salaryStatus.textContent = window.DEKKO_LANGUAGE === "bn"
                    ? "প্রধান কার্যালয় অথবা কারখানা নির্বাচন করুন।"
                    : "Please select Head Office or Factory.";
            });
        }


        const salarySummaryView = $("salaryLastMonthSummary");
        const salarySummaryBackButton = $("salarySummaryBackButton");

        // Keep the Summary page hidden until a Summary card is selected.
        if (salarySummaryView) {
            salarySummaryView.style.setProperty("display", "none", "important");
        }

        async function openLastMonthSalarySummary(source) {
            if (!["headoffice", "factory"].includes(source)) return;

            if (salarySourcePicker) salarySourcePicker.style.display = "none";
            if (salarySourceWorkspace) salarySourceWorkspace.style.display = "none";
            if (salarySummaryView) salarySummaryView.style.setProperty("display", "block", "important");

            const heading = $("salarySummaryHeading");
            const monthHeading = $("salarySummaryMonth");
            const status = $("salarySummaryStatus");
            const searchInput = $("salarySummarySearch");
            const searchClear = $("salarySummarySearchClear");
            const tbody = $("salarySummaryTableBody");
            const tfoot = $("salarySummaryTableFoot");

            const sourceName = source === "factory"
                ? (window.DEKKO_LANGUAGE === "bn" ? "কারখানা" : "Factory")
                : (window.DEKKO_LANGUAGE === "bn" ? "প্রধান কার্যালয়" : "Head Office");

            if (heading) heading.textContent = window.DEKKO_LANGUAGE === "bn"
                ? sourceName + "-এর গত মাসের বেতন রেকর্ড"
                : sourceName + " Last Month Salary Record";
            if (tbody) tbody.replaceChildren();
            if (tfoot) tfoot.replaceChildren();
            if (searchInput) searchInput.value = "";
            if (status) status.textContent = "কর্মচারী ও বেতনের তথ্য লোড হচ্ছে...";

            try {
                await checkAdmin();

                const today = new Date();
                const previousMonth = new Date(today.getFullYear(), today.getMonth(), 1);
                previousMonth.setMonth(previousMonth.getMonth() - 1);

                const year = previousMonth.getFullYear();
                const monthNumber = String(previousMonth.getMonth() + 1).padStart(2, "0");
                const salaryMonth = year + "-" + monthNumber;


                const employeeView = source === "factory"
                    ? "employee_directory_factory_public"
                    : "employee_directory_public";

                const recordsTable = source === "factory"
                    ? "salary_records_factory"
                    : "salary_records_head_office";

                const employeeParams = new URLSearchParams({
                    select: "employee_no,employee_name,employee_name_bangla,department,designation",
                    order: "employee_name.asc"
                });

                const salaryParams = new URLSearchParams({
                    select: "employee_no,salary_month,payable_salary,payment_method",
                    salary_month: "lte." + salaryMonth,
                    order: "employee_no.asc,salary_month.desc"
                });

                const headers = {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken,
                    Range: "0-9999"
                };

                const [employeeResponse, salaryResponse] = await Promise.all([
                    fetch(
                        SUPABASE_URL + "/rest/v1/" + employeeView + "?" + employeeParams,
                        { headers }
                    ),
                    fetch(
                        SUPABASE_URL + "/rest/v1/" + recordsTable + "?" + salaryParams,
                        { headers }
                    )
                ]);

                if (!employeeResponse.ok) {
                    throw new Error("কর্মচারীদের তালিকায় সমস্যা: " + await employeeResponse.text());
                }
                if (!salaryResponse.ok) {
                    throw new Error("বেতনের রেকর্ডে সমস্যা: " + await salaryResponse.text());
                }

                const employees = await employeeResponse.json();
                const records = await salaryResponse.json();

                const latestMonthByEmployee = new Map();
                const totalsByEmployee = new Map();

                records.forEach(record => {
                    const employeeNo = String(record.employee_no || "");
                    const recordMonth = String(record.salary_month || "");

                    if (!employeeNo || !recordMonth || recordMonth > salaryMonth) return;

                    const currentLatest = latestMonthByEmployee.get(employeeNo);

                    if (!currentLatest || recordMonth > currentLatest) {
                        latestMonthByEmployee.set(employeeNo, recordMonth);
                    }
                });

                records.forEach(record => {
                    const employeeNo = String(record.employee_no || "");
                    const recordMonth = String(record.salary_month || "");

                    if (!employeeNo || !recordMonth) return;
                    if (latestMonthByEmployee.get(employeeNo) !== recordMonth) return;

                    if (!totalsByEmployee.has(employeeNo)) {
                        totalsByEmployee.set(employeeNo, {
                            bank: 0,
                            cash: 0,
                            wallet: 0,
                            total: 0,
                            salaryMonth: recordMonth
                        });
                    }

                    const amount = Number(record.payable_salary || 0);
                    if (!Number.isFinite(amount)) return;

                    const totals = totalsByEmployee.get(employeeNo);
                    const method = String(record.payment_method || "").toUpperCase();

                    totals.total += amount;

                    if (method === "BANK") totals.bank += amount;
                    else if (method === "CASH") totals.cash += amount;
                    else if (method === "MOBILE WALLET (ROCKET)") totals.wallet += amount;
                });

                const formatAmount = amount => "৳ " + amount.toLocaleString("en-BD", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });


                const addCell = (row, value, className) => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    if (className) cell.className = className;
                    row.appendChild(cell);
                };

                const sortedEmployees = [...employees].sort((a, b) => {
                    const departmentCompare = String(a.department || "").localeCompare(
                        String(b.department || ""),
                        undefined,
                        { sensitivity: "base" }
                    );
                    if (departmentCompare !== 0) return departmentCompare;

                    const designationA = normalizeDesignation(a.designation);
                    const designationB = normalizeDesignation(b.designation);

                    const rankA = DESIGNATION_RANK.get(designationA)
                        ?? DESIGNATION_ORDER.length;
                    const rankB = DESIGNATION_RANK.get(designationB)
                        ?? DESIGNATION_ORDER.length;

                    if (rankA !== rankB) return rankA - rankB;

                    return String(a.employee_name || "").localeCompare(
                        String(b.employee_name || ""),
                        undefined,
                        { sensitivity: "base" }
                    );
                });

                const renderSalarySummaryRows = () => {
                    const query = String(searchInput?.value || "").trim().toLowerCase();

                    const filteredEmployees = sortedEmployees.filter(employee => {
                        const name = `${employee.employee_name || ""} ${employee.employee_name_bangla || ""}`.toLowerCase();
                        const employeeNo = String(employee.employee_no || "").toLowerCase();
                        return !query || name.includes(query) || employeeNo.includes(query);
                    });

                    tbody.replaceChildren();
                    tfoot.replaceChildren();

                    const grand = { bank: 0, cash: 0, wallet: 0, total: 0 };

                    filteredEmployees.forEach((employee, index) => {
                        const employeeNo = String(employee.employee_no || "");
                        if (!employeeNo) return;

                        const totals = totalsByEmployee.get(employeeNo) || {
                            bank: 0,
                            cash: 0,
                            wallet: 0,
                            total: 0,
                            salaryMonth: ""
                        };

                        grand.bank += totals.bank;
                        grand.cash += totals.cash;
                        grand.wallet += totals.wallet;
                        grand.total += totals.total;

                        const row = document.createElement("tr");
                        addCell(row, String(index + 1));
                        addCell(row, employee.department || "-");
                        addCell(row, employee.employee_no || "-");
                        addCell(row, getEmployeeDisplayName(employee));
                        addCell(row, employee.designation || "-");
                        addCell(row, formatAmount(totals.bank), "salary-summary-amount");
                        addCell(row, formatAmount(totals.cash), "salary-summary-amount");
                        addCell(row, formatAmount(totals.wallet), "salary-summary-amount");
                        addCell(row, formatAmount(totals.total), "salary-summary-amount salary-summary-total");

                        const displaySalaryMonth = totals.salaryMonth
                            ? new Date(
                                Number(totals.salaryMonth.slice(0, 4)),
                                Number(totals.salaryMonth.slice(5, 7)) - 1,
                                1
                            ).toLocaleDateString("bn-BD", {
                                month: "long",
                                year: "numeric"
                            })
                            : "—";

                        addCell(row, displaySalaryMonth);
                        tbody.appendChild(row);
                    });

                    const grandRow = document.createElement("tr");
                    grandRow.className = "salary-summary-grand-total";

                    const grandLabel = document.createElement("td");
                    grandLabel.colSpan = 5;
                    grandLabel.textContent = "সর্বমোট";
                    grandRow.appendChild(grandLabel);

                    addCell(grandRow, formatAmount(grand.bank));
                    addCell(grandRow, formatAmount(grand.cash));
                    addCell(grandRow, formatAmount(grand.wallet));
                    addCell(grandRow, formatAmount(grand.total));
                    addCell(grandRow, "—");
                    tfoot.appendChild(grandRow);

                    if (status) {
                        const isBangla = window.DEKKO_LANGUAGE === "bn";

                        status.textContent = query
                            ? (isBangla
                                ? "অনুসন্ধানের ফলাফল: "
                                : "Search results: ") + filteredEmployees.length +
                              (isBangla ? " জনের মধ্যে " : " of ") + employees.length +
                              (isBangla ? " জন কর্মচারী" : " employees")
                            : employees.length
                                ? (isBangla ? "মোট কর্মচারী: " : "Total Employees: ") +
                                  employees.length +
                                  (isBangla ? " | বেতন রেকর্ড: " : " | Salary Records: ") +
                                  records.length
                                : (isBangla
                                    ? "কোনো কর্মচারী পাওয়া যায়নি।"
                                    : "No employees found.");
                    }
                };

                if (searchInput) {
                    searchInput.oninput = renderSalarySummaryRows;
                }

                if (searchClear) {
                    searchClear.onclick = () => {
                        if (searchInput) {
                            searchInput.value = "";
                            searchInput.focus();
                        }
                        renderSalarySummaryRows();
                    };
                }

                renderSalarySummaryRows();

                if (document.__dekkoSalarySummaryLanguageHandler) {
                    document.removeEventListener(
                        "dekko:languagechange",
                        document.__dekkoSalarySummaryLanguageHandler
                    );
                }

                document.__dekkoSalarySummaryLanguageHandler = renderSalarySummaryRows;
                document.addEventListener(
                    "dekko:languagechange",
                    document.__dekkoSalarySummaryLanguageHandler
                );
            } catch (error) {
                console.error("Unable to load last month salary summary:", error);
                if (status) status.textContent = error.message || "বেতনের সারসংক্ষেপ লোড করা যায়নি।";
            }
        }

        if (salarySourcePicker) {
            salarySourcePicker.querySelectorAll("[data-salary-summary-source]").forEach(button => {
                button.addEventListener("click", function () {
                    openLastMonthSalarySummary(button.dataset.salarySummarySource);
                });
            });
        }

        if (salarySummaryBackButton) {
            salarySummaryBackButton.addEventListener("click", function () {
                if (salarySummaryView) salarySummaryView.style.setProperty("display", "none", "important");
                if (management) management.style.display = "block";
                if (salarySourcePicker) salarySourcePicker.style.display = "grid";
                if (salarySourceWorkspace) salarySourceWorkspace.style.display = "none";
                salaryStatus.textContent = "বেতন ব্যবস্থাপনার একটি বিভাগ নির্বাচন করুন।";
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        salaryButton.addEventListener("click", async function () {
            try {
                await checkAdmin();
            } catch (error) {
                if (!accessToken) {
                    window.__openSalaryAfterLogin = false;
                    updateDashboardAdminState();
                    return;
                }

                window.alert(error.message || "প্রবেশাধিকার নেই।");
                return;
            }

            const idsToHide = [
                "listPage", "allEmployeesPage", "favoritePage",
                "birthdayPage", "departmentPage", "detailsPage",
                "adminPage", "loginPage"
            ];

            idsToHide.forEach(id => {
                const page = $(id);
                if (page) page.style.display = "none";
            });

            const departmentSection = $("departmentSection");
            const employeeList = $("employeeList");
            const appTitle = $("appTitle");

            if (departmentSection) departmentSection.style.display = "none";
            if (employeeList) employeeList.style.display = "none";
            if (appTitle) appTitle.style.display = "none";

            salaryPage.style.display = "block";
            window.scrollTo({ top: 0, behavior: "smooth" });
            initializeSalary();
        });

        const salaryBackButton = $("salaryBackButton");
        if (salaryBackButton) {
            salaryBackButton.addEventListener("click", function () {
                const salaryEntryForm = $("salaryEntryForm");
                if (salaryEntryForm) salaryEntryForm.reset();

                const salaryEmployeeSearch = $("salaryEmployeeSearch");
                if (salaryEmployeeSearch) salaryEmployeeSearch.value = "";

                const salaryEmployeeSuggestions = $("salaryEmployeeSuggestions");
                if (salaryEmployeeSuggestions) {
                    salaryEmployeeSuggestions.replaceChildren();
                    salaryEmployeeSuggestions.hidden = true;
                }

                if (monthInput) monthInput.value = currentMonth;
                updateNet();

                salaryPage.style.display = "none";

                const homePage = $("listPage");
                const adminButton = $("adminButton");
                const appTitle = $("appTitle");
                const departmentSection = $("departmentSection");
                const employeeList = $("employeeList");

                if (homePage) homePage.style.display = "block";
                if (adminButton) adminButton.style.removeProperty("display");
                if (appTitle) appTitle.style.display = "";
                if (departmentSection) departmentSection.style.display = "block";
                if (employeeList) employeeList.style.display = "block";

                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        if (loginButton) {
            loginButton.addEventListener("click", function () {
                salaryPage.style.display = "none";
                const adminButton = $("adminButton");
                if (adminButton) adminButton.click();
            });
        }

        function formatSalaryAmount(value) {
            const n = Number(String(value).replace(/,/g, ""));
            if (!Number.isFinite(n)) return "";
            return new Intl.NumberFormat("en-IN", {
                maximumFractionDigits: 2
            }).format(n);
        }

        function getAmount(id) {
            const raw = String($(id).value).replace(/,/g, "").trim();
            const n = raw === "" ? 0 : Number(raw);
            if (!Number.isFinite(n) || n < 0) {
                throw new Error("Enter valid non-negative salary amounts.");
            }
            return Math.round(n * 100) / 100;
        }

        const deductionIds = [
            "absentAmount",
            "incomeTax",
            "lunchBill",
            "excessMobileBill",
            "loanRepayment",
            "otherDeductions"
        ];

        function roundedAmount(value) {
            return Math.round((value + Number.EPSILON) * 100) / 100;
        }


        function amountInBanglaWords(value, withDot = false) {
            let number = Math.floor(Math.abs(Number(value) || 0));

            const words = [
                "শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়",
                "দশ", "এগারো", "বারো", "তেরো", "চৌদ্দ", "পনেরো", "ষোলো", "সতেরো", "আঠারো", "উনিশ",
                "বিশ", "একুশ", "বাইশ", "তেইশ", "চব্বিশ", "পঁচিশ", "ছাব্বিশ", "সাতাশ", "আটাশ", "ঊনত্রিশ",
                "ত্রিশ", "একত্রিশ", "বত্রিশ", "তেত্রিশ", "চৌত্রিশ", "পঁয়ত্রিশ", "ছত্রিশ", "সাঁইত্রিশ", "আটত্রিশ", "ঊনচল্লিশ",
                "চল্লিশ", "একচল্লিশ", "বিয়াল্লিশ", "তেতাল্লিশ", "চুয়াল্লিশ", "পঁয়তাল্লিশ", "ছেচল্লিশ", "সাতচল্লিশ", "আটচল্লিশ", "ঊনপঞ্চাশ",
                "পঞ্চাশ", "একান্ন", "বাহান্ন", "তিপ্পান্ন", "চুয়ান্ন", "পঞ্চান্ন", "ছাপ্পান্ন", "সাতান্ন", "আটান্ন", "ঊনষাট",
                "ষাট", "একষট্টি", "বাষট্টি", "তেষট্টি", "চৌষট্টি", "পঁয়ষট্টি", "ছেষট্টি", "সাতষট্টি", "আটষট্টি", "ঊনসত্তর",
                "সত্তর", "একাত্তর", "বাহাত্তর", "তিয়াত্তর", "চুয়াত্তর", "পঁচাত্তর", "ছিয়াত্তর", "সাতাত্তর", "আটাত্তর", "ঊনআশি",
                "আশি", "একাশি", "বিরাশি", "তিরাশি", "চুরাশি", "পঁচাশি", "ছিয়াশি", "সাতাশি", "আটাশি", "ঊননব্বই",
                "নব্বই", "একানব্বই", "বিরানব্বই", "তিরানব্বই", "চুরানব্বই", "পঁচানব্বই", "ছিয়ানব্বই", "সাতানব্বই", "আটানব্বই", "নিরানব্বই"
            ];

            function underThousand(n) {
                if (n < 100) return words[n];
                const hundreds = Math.floor(n / 100);
                const remainder = n % 100;
                return words[hundreds] + "শত" +
                    (remainder ? " " + words[remainder] : "");
            }

            if (number === 0) return "শূন্য টাকা মাত্র" + (withDot ? "." : "");

            const groups = [
                [10000000, "কোটি"],
                [100000, "লাখ"],
                [1000, "হাজার"],
                [1, ""]
            ];

            const parts = [];

            for (const [size, label] of groups) {
                if (number >= size) {
                    const count = Math.floor(number / size);
                    number %= size;
                    parts.push(underThousand(count) + (label ? " " + label : ""));
                }
            }

            return parts.join(" ") + " টাকা মাত্র" + (withDot ? "." : "");
        }

        function salaryAmountInWords(value) {
            if (window.DEKKO_LANGUAGE === "bn") return amountInBanglaWords(value);
            let number = Math.floor(Math.abs(value));

            const ones = [
                "Zero", "One", "Two", "Three", "Four", "Five",
                "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
                "Twelve", "Thirteen", "Fourteen", "Fifteen",
                "Sixteen", "Seventeen", "Eighteen", "Nineteen"
            ];
            const tens = [
                "", "", "Twenty", "Thirty", "Forty", "Fifty",
                "Sixty", "Seventy", "Eighty", "Ninety"
            ];

            function underThousand(n) {
                let result = "";
                if (n >= 100) {
                    result += ones[Math.floor(n / 100)] + " Hundred";
                    n %= 100;
                    if (n) result += " ";
                }
                if (n >= 20) {
                    result += tens[Math.floor(n / 10)];
                    n %= 10;
                    if (n) result += " " + ones[n];
                } else if (n > 0 || !result) {
                    result += ones[n];
                }
                return result;
            }

            if (number === 0) return "Zero Taka Only";

            const groups = [
                [10000000, "Crore"],
                [100000, "Lakh"],
                [1000, "Thousand"],
                [1, ""]
            ];
            const parts = [];

            for (const [size, label] of groups) {
                if (number >= size) {
                    const count = Math.floor(number / size);
                    number %= size;
                    parts.push(
                        underThousand(count) + (label ? " " + label : "")
                    );
                }
            }

            return parts.join(" ") + " Taka Only";
        }

        function updateNet() {
            try {
                const payable = getAmount("payableSalary");
                const basic = roundedAmount(payable * 0.60);
                const houseRent = roundedAmount(payable * 0.30);
                const medical = roundedAmount(payable * 0.05);
                const conveyance = roundedAmount(payable * 0.05);
                const others = getAmount("othersAllowance");
                const deductions = deductionIds.reduce(
                    (sum, id) => sum + getAmount(id), 0
                );

                const totalEarnings = payable + others;

                $("totalEarningsPreview").textContent =
                    "৳ " + formatSalaryAmount(totalEarnings);
                $("totalDeductionsPreview").textContent =
                    "৳ " + formatSalaryAmount(deductions);

                $("basicSalary").value = formatSalaryAmount(basic);
                $("houseRentAllowance").value = formatSalaryAmount(houseRent);
                $("medicalAllowance").value = formatSalaryAmount(medical);
                $("conveyanceAllowance").value = formatSalaryAmount(conveyance);

                $("salaryAllowances").value =
                    (houseRent + medical + conveyance + others).toFixed(2);
                $("salaryDeductions").value = deductions.toFixed(2);
                const netPay = payable + others - deductions;
                $("salaryNetPreview").textContent = formatSalaryAmount(netPay);
                $("salaryNetWordsPreview").textContent =
                    "(" + salaryAmountInWords(netPay) + ")";
            } catch (_) {
                $("salaryNetPreview").textContent = "সঠিক পরিমাণ লিখুন";
                $("salaryNetWordsPreview").textContent = "";
            }
        }

        document.addEventListener("dekko:languagechange", updateNet);
        const salaryAmountIds = [
            "payableSalary", "basicSalary", "houseRentAllowance",
            "medicalAllowance", "conveyanceAllowance", "othersAllowance",
            ...deductionIds
        ];

        salaryAmountIds.forEach(id => {
            const field = $(id);
            if (!field) return;

            field.addEventListener("focus", function () {
                field.value = field.value.replace(/,/g, "");
            });

            field.addEventListener("blur", function () {
                if (field.value.trim() !== "") {
                    field.value = formatSalaryAmount(field.value);
                }
            });

            if (!field.readOnly) {
                field.addEventListener("input", updateNet);
            }
        });

        const salaryHolidayYearCache = new Map();

        async function getSalaryHolidayRecords(year) {
            if (salaryHolidayYearCache.has(year)) {
                return salaryHolidayYearCache.get(year);
            }

            const response = await fetch(
                SUPABASE_URL + "/rest/v1/office_calendar?select=event_date,event_type&event_date=gte." +
                year + "-01-01&event_date=lte." + year + "-12-31&order=event_date.asc",
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: "Bearer " + SUPABASE_KEY
                    }
                }
            );

            if (!response.ok) {
                throw new Error(
                    "ছুটির ক্যালেন্ডার লোড করা যায়নি (HTTP " +
                    response.status + ")."
                );
            }

            const records = await response.json();
            const result = Array.isArray(records) ? records : [];
            salaryHolidayYearCache.set(year, result);
            return result;
        }

        async function updateWorkingDaysForMonth(month) {
            const workingInput = $("salaryWorkingDays");
            if (!workingInput) return;

            workingInput.readOnly = true;
            workingInput.setAttribute("aria-readonly", "true");

            if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
                workingInput.value = "";
                updatePresentDays();
                throw new Error("সঠিক বেতনের মাস নির্বাচন করুন।");
            }

            const [yearText, monthText] = month.split("-");
            const year = Number(yearText);
            const monthNumber = Number(monthText);
            const monthIndex = monthNumber - 1;

            const records = await getSalaryHolidayRecords(year);

            if (monthInput.value !== month) return;

            const recordsByDate = new Map();

            records.forEach(record => {
                if (!recordsByDate.has(record.event_date)) {
                    recordsByDate.set(record.event_date, []);
                }
                recordsByDate.get(record.event_date).push(record);
            });

            const daysInMonth = new Date(
                year, monthNumber, 0
            ).getDate();

            let workingDays = 0;

            for (let day = 1; day <= daysInMonth; day++) {
                const key = year + "-" +
                    String(monthNumber).padStart(2, "0") + "-" +
                    String(day).padStart(2, "0");

                const dayRecords = recordsByDate.get(key) || [];
                const date = new Date(year, monthIndex, day);

                const special = dayRecords.some(
                    r => r.event_type === "Special Working Day"
                );

                const government = !special && dayRecords.some(
                    r => r.event_type === "Government"
                );

                const office = !special && (
                    dayRecords.some(r => r.event_type === "Office") ||
                    (
                        date.getDay() === 6 &&
                        day !== 8 &&
                        (day === 1 || day > 8)
                    )
                );

                const weekly = !special && (
                    date.getDay() === 5 ||
                    (
                        dayRecords.some(r => r.event_type === "Weekly") &&
                        date.getDay() !== 6
                    )
                );

                if (special || !(government || office || weekly)) {
                    workingDays++;
                }
            }

            workingInput.value = String(workingDays);
            updatePresentDays();

            return workingDays;
        }

        function updatePresentDays() {
            const workingInput = $("salaryWorkingDays");
            const presentInput = $("salaryPresentDays");
            const leaveInput = $("salaryLeaveDays");
            const absentInput = $("salaryAbsentDays");

            if (!workingInput || !presentInput || !leaveInput || !absentInput) return;

            const workingText = workingInput.value.trim();
            const leaveText = leaveInput.value.trim();
            const absentText = absentInput.value.trim();

            if (workingText === "") {
                presentInput.value = "";
                return;
            }

            const working = Number(workingText);
            const leave = leaveText === "" ? 0 : Number(leaveText);
            const absent = absentText === "" ? 0 : Number(absentText);

            if (![working, leave, absent].every(Number.isInteger) ||
                working < 0 || leave < 0 || absent < 0 ||
                leave + absent > working) {
                presentInput.value = "";
                return;
            }

            presentInput.value = String(working - leave - absent);
        }

        ["salaryWorkingDays", "salaryLeaveDays", "salaryAbsentDays"].forEach(id => {
            const input = $(id);
            if (input) {
                input.addEventListener("input", updatePresentDays);
                input.addEventListener("change", updatePresentDays);
            }
        });
        updatePresentDays();

        function refreshSalaryWorkingDays() {
            const workingInput = $("salaryWorkingDays");
            if (!workingInput) return Promise.resolve();

            if (!employeeSelect || !employeeSelect.value ||
                !monthInput || !monthInput.value) {
                workingInput.value = "";
                updatePresentDays();
                return Promise.resolve();
            }

            saveStatus.textContent = "ছুটির ক্যালেন্ডার থেকে কর্মদিবসের তথ্য লোড হচ্ছে...";

            return updateWorkingDaysForMonth(monthInput.value)
                .then(() => {
                    saveStatus.textContent = "ছুটির ক্যালেন্ডার অনুযায়ী কর্মদিবস হালনাগাদ হয়েছে।";
                })
                .catch(error => {
                    workingInput.value = "";
                    updatePresentDays();
                    saveStatus.textContent = error.message;
                });
        }

        if (monthInput) {
            monthInput.addEventListener("change", function () {
                refreshSalaryWorkingDays();
            });
        }

        if (employeeSelect) {
            employeeSelect.addEventListener("change", function () {
                const leaveInput = $("salaryLeaveDays");
                const absentInput = $("salaryAbsentDays");

                if (leaveInput) leaveInput.value = "";
                if (absentInput) absentInput.value = "";

                refreshSalaryWorkingDays();
            });
        }

        async function saveRecords(records) {
            const response = await fetch(
                SUPABASE_URL +
                "/rest/v1/" + salaryRecordsTable() +
                "?on_conflict=employee_no,salary_month,payment_method",
                {
                    method: "POST",
                    headers: {
                        ...apiHeaders(),
                        Prefer: "resolution=merge-duplicates,return=minimal"
                    },
                    body: JSON.stringify(records)
                }
            );

            if (!response.ok) {
                throw new Error("ডেটাবেসে সমস্যা (" + response.status + "): " +
                    await response.text());
            }
        }


        let isEditingSalary = false;
        let editingEmployeeNo = "";
        let editingMonth = "";
        let editingPaymentMethod = "";
        let originalSalaryFormValues = null;

        const editSalaryButton = $("editSalaryButton");
        const cancelSalaryEditButton = $("cancelSalaryEditButton");
        const saveSalaryButton = $("saveSalaryButton");

        const salaryPaymentStatus = $("salaryPublishStatus");
        const salaryPaymentOptions = document.querySelectorAll(
            "#salaryEntryForm .salary-payment-option"
        );

        function syncSalaryPaymentOptions() {
            if (!salaryPaymentStatus) return;

            salaryPaymentOptions.forEach(button => {
                const selected = button.dataset.payment === salaryPaymentStatus.value;
                button.classList.toggle("active", selected);
                button.setAttribute("aria-pressed", String(selected));
            });
        }

        salaryPaymentOptions.forEach(button => {
            button.addEventListener("click", function () {
                if (!salaryPaymentStatus) return;
                salaryPaymentStatus.value = button.dataset.payment;
                syncSalaryPaymentOptions();
            });
        });

        syncSalaryPaymentOptions();

        function setSalaryEditMode(enabled) {
            isEditingSalary = enabled;
            if (saveSalaryButton) {
                saveSalaryButton.textContent =
                    enabled ? "বেতন হালনাগাদ করুন" : "বেতন সংরক্ষণ করুন";
            }
            if (cancelSalaryEditButton) {
                cancelSalaryEditButton.hidden = !enabled;
            }
            if (editSalaryButton) {
                editSalaryButton.disabled = enabled;
            }
            salaryPaymentOptions.forEach(button => {
                button.disabled = enabled;
            });
        }

        if (editSalaryButton) {
            editSalaryButton.addEventListener("click", async function () {
                saveStatus.textContent = "সংরক্ষিত বেতনের তথ্য লোড হচ্ছে...";

                try {
                    await checkAdmin();

                    const employeeNo = employeeSelect.value;
                    const month = monthInput.value;
                    const paymentMethod = salaryPaymentStatus.value;
                    if (!["BANK", "CASH", "Mobile Wallet (Rocket)"].includes(paymentMethod)) {
                        throw new Error("সম্পাদনার আগে ব্যাংক, নগদ অথবা রকেট নির্বাচন করুন।");
                    }

                    if (!employeeNumbers.has(employeeNo)) {
                        throw new Error("প্রথমে একজন কর্মচারী নির্বাচন করুন।");
                    }
                    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
                        throw new Error("সঠিক বেতনের মাস নির্বাচন করুন।");
                    }

                    const query = new URLSearchParams({
                        select: "employee_no,salary_month,payable_salary,others_allowance,absent_amount,income_tax,lunch_bill,excess_mobile_bill,loan_repayment,other_deductions,working_days,present_days,leave_days,absent_days,payment_method,remarks",
                        employee_no: "eq." + employeeNo,
                        salary_month: "eq." + month,
                        payment_method: "eq." + paymentMethod,
                        limit: "1"
                    });

                    const response = await fetch(
                        SUPABASE_URL + "/rest/v1/" + salaryRecordsTable() + "?" + query,
                        { headers: apiHeaders() }
                    );

                    if (!response.ok) {
                        throw new Error(
                            "বেতনের তথ্য লোড করা যায়নি: " + await response.text()
                        );
                    }

                    const rows = await response.json();
                    if (!rows.length) {
                        throw new Error(
                            "এই কর্মচারীর নির্বাচিত মাসে " + (paymentMethod === "BANK" ? "ব্যাংক" : paymentMethod === "CASH" ? "নগদ" : "রকেট") + " পদ্ধতিতে কোনো বেতনের রেকর্ড পাওয়া যায়নি।"
                        );
                    }

                    const record = rows[0];
                    const setValue = (id, value) => {
                        const field = $(id);
                        if (field) {
                            field.value = value == null ? "" : String(value);
                        }
                    };

                    await updateWorkingDaysForMonth(record.salary_month);
                    setValue("salaryPresentDays", record.present_days);
                    setValue("salaryLeaveDays", record.leave_days);
                    setValue("salaryAbsentDays", record.absent_days);
                    updatePresentDays();
                    setValue("payableSalary", record.payable_salary ?? 0);
                    setValue("othersAllowance", record.others_allowance ?? 0);
                    setValue("absentAmount", record.absent_amount ?? 0);
                    setValue("incomeTax", record.income_tax ?? 0);
                    setValue("lunchBill", record.lunch_bill ?? 0);
                    setValue("excessMobileBill", record.excess_mobile_bill ?? 0);
                    setValue("loanRepayment", record.loan_repayment ?? 0);
                    setValue("otherDeductions", record.other_deductions ?? 0);
                    setValue("salaryPublishStatus", record.payment_method || "BANK");
                    syncSalaryPaymentOptions();
                    setValue("salaryRemarks", record.remarks || "");

                    editingEmployeeNo = record.employee_no;
                    editingMonth = record.salary_month;
                    editingPaymentMethod = record.payment_method || "BANK";
                    updateNet();

                    const salaryForm = $("salaryEntryForm");
                    originalSalaryFormValues = Array.from(
                        salaryForm.querySelectorAll("input, select, textarea")
                    ).map(field => [field.id, field.value]);

                    setSalaryEditMode(true);
                    saveStatus.textContent =
                        "বেতনের তথ্য লোড হয়েছে। প্রয়োজনীয় পরিবর্তন করে বেতন হালনাগাদ করুন।";
                } catch (error) {
                    saveStatus.textContent = error.message;
                }
            });
        }

        if (cancelSalaryEditButton) {
            cancelSalaryEditButton.addEventListener("click", function () {
                if (originalSalaryFormValues) {
                    originalSalaryFormValues.forEach(([id, value]) => {
                        const field = $(id);
                        if (field) field.value = value;
                    });
                    syncSalaryPaymentOptions();
                    updateNet();
                }

                originalSalaryFormValues = null;
                setSalaryEditMode(false);
                editingEmployeeNo = "";
                editingMonth = "";
                editingPaymentMethod = "";
                saveStatus.textContent =
                    "সম্পাদনা বাতিল হয়েছে। আগের সংরক্ষিত বেতনের তথ্য ফিরিয়ে আনা হয়েছে।";
            });
        }

        const form = $("salaryEntryForm");
        if (form) {
            form.addEventListener("submit", async function (event) {
                event.preventDefault();
                saveStatus.textContent = "সংরক্ষণ করা হচ্ছে...";

                try {
                    await checkAdmin();

                    const employeeNo = employeeSelect.value;
                    const month = monthInput.value;
                    const paymentMethod = salaryPaymentStatus.value;

                    if (!["BANK", "CASH", "Mobile Wallet (Rocket)"].includes(paymentMethod)) {
                        throw new Error("ব্যাংক, নগদ অথবা রকেট নির্বাচন করুন।");
                    }

                    if (isEditingSalary &&
                        (employeeNo !== editingEmployeeNo ||
                         month !== editingMonth ||
                         paymentMethod !== editingPaymentMethod)) {
                        throw new Error(
                            "সম্পাদনার সময় কর্মচারী, মাস অথবা পরিশোধের মাধ্যম পরিবর্তিত হয়েছে। সম্পাদনা বাতিল করে সঠিক বেতনের তথ্য আবার লোড করুন।"
                        );
                    }
                    await updateWorkingDaysForMonth(month);
                    const readOptionalDays = (id) => {
                        const value = $(id).value.trim();
                        if (value === "") return null;
                        const number = Number(value);
                        return Number.isFinite(number) && Number.isInteger(number) && number >= 0
                            ? number
                            : NaN;
                    };

                    const workingDays = readOptionalDays("salaryWorkingDays");
                    const leaveDays = readOptionalDays("salaryLeaveDays");
                    const absentDays = readOptionalDays("salaryAbsentDays");

                    const presentDays = workingDays === null ? null : workingDays - ((leaveDays ?? 0) + (absentDays ?? 0));
                    if ([workingDays, leaveDays, absentDays].some(Number.isNaN) || (presentDays !== null && presentDays < 0)) {
                        alert("উপস্থিতি, ছুটি ও অনুপস্থিতির দিন পূর্ণসংখ্যা হতে হবে এবং উপস্থিতির দিন ঋণাত্মক হতে পারবে না।");
                        return;
                    }

                    const payableSalary = getAmount("payableSalary");
                    const basic = Math.round((payableSalary * 0.60 + Number.EPSILON) * 100) / 100;
                    const houseRent = Math.round((payableSalary * 0.30 + Number.EPSILON) * 100) / 100;
                    const medical = Math.round((payableSalary * 0.05 + Number.EPSILON) * 100) / 100;
                    const conveyance = Math.round((payableSalary * 0.05 + Number.EPSILON) * 100) / 100;
                    const othersAllowance = getAmount("othersAllowance");

                    const absentAmount = getAmount("absentAmount");
                    const incomeTaxAmount = getAmount("incomeTax");
                    const lunchBill = getAmount("lunchBill");
                    const excessMobileBill = getAmount("excessMobileBill");
                    const loanRepayment = getAmount("loanRepayment");
                    const otherDeductionsAmount = getAmount("otherDeductions");

                    const allowances = houseRent + medical + conveyance + othersAllowance;
                    const deductions = absentAmount + incomeTaxAmount + lunchBill +
                        excessMobileBill + loanRepayment + otherDeductionsAmount;
                    const totalEarnings = payableSalary + othersAllowance;
                    const netPay = totalEarnings - deductions;

                    const attendance = [workingDays, presentDays, leaveDays, absentDays];
                    if (!attendance.every(n => n === null || (Number.isInteger(n) && n >= 0))) {
                        throw new Error("উপস্থিতি, ছুটি ও অনুপস্থিতির দিন শূন্য বা ধনাত্মক পূর্ণসংখ্যা হতে হবে, অথবা খালি রাখতে হবে।");
                    }

                    if (!employeeNumbers.has(employeeNo)) {
                        throw new Error("সঠিক কর্মচারী নির্বাচন করুন।");
                    }
                    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
                        throw new Error("সঠিক বেতনের মাস নির্বাচন করুন।");
                    }
                    if (deductions > totalEarnings) {
                        throw new Error("মোট কর্তনের পরিমাণ মোট আয়ের চেয়ে বেশি হতে পারবে না।");
                    }

                    await saveRecords([{
                        employee_no: employeeNo,
                        salary_month: month,
                        working_days: workingDays,
                        present_days: presentDays,
                        leave_days: leaveDays,
                        absent_days: absentDays,
                        payable_salary: payableSalary,
                        basic_salary: basic,
                        house_rent_allowance: houseRent,
                        medical_allowance: medical,
                        conveyance_allowance: conveyance,
                        special_allowance: 0,
                        others_allowance: othersAllowance,
                        employee_provident_fund: 0,
                        income_tax: incomeTaxAmount,
                        health_insurance: 0,
                        absent_amount: absentAmount,
                        lunch_bill: lunchBill,
                        excess_mobile_bill: excessMobileBill,
                        loan_repayment: loanRepayment,
                        other_deductions: otherDeductionsAmount,
                        allowances: allowances,
                        deductions: deductions,
                        net_pay: netPay,
                        payment_method: paymentMethod,
                        remarks: $("salaryRemarks").value.trim(),
                        status: "Published"
                    }]);

                    saveStatus.textContent = isEditingSalary
                        ? "বেতন সফলভাবে হালনাগাদ হয়েছে।"
                        : "বেতন সফলভাবে সংরক্ষিত হয়েছে।";
                    setSalaryEditMode(false);
                    originalSalaryFormValues = null;
                    editingEmployeeNo = "";
                    editingMonth = "";
                    editingPaymentMethod = "";
                } catch (error) {
                    saveStatus.textContent = error.message;
                }
            });
        }

        function parseCsvLine(line) {
            const fields = [];
            let value = "";
            let quoted = false;

            for (let i = 0; i < line.length; i++) {
                const ch = line[i];

                if (ch === '"' && quoted && line[i + 1] === '"') {
                    value += '"';
                    i++;
                } else if (ch === '"') {
                    quoted = !quoted;
                } else if (ch === "," && !quoted) {
                    fields.push(value.trim());
                    value = "";
                } else {
                    value += ch;
                }
            }

            fields.push(value.trim());
            return fields;
        }

        const viewButton = $("viewPaySlipButton");
        if (viewButton) {
            viewButton.addEventListener("click", async function () {
                slipResult.replaceChildren();
                slipResult.textContent = "বেতন স্লিপ লোড হচ্ছে...";

                try {
                    await checkAdmin();

                    const employeeNo = slipEmployee.value;
                    const month = slipMonth.value;
                    const paymentMethod = slipPaymentMethod.value;
                    if (!["BANK", "CASH", "Mobile Wallet (Rocket)"].includes(paymentMethod)) {
                        throw new Error("ব্যাংক, নগদ অথবা রকেট নির্বাচন করুন।");
                    }

                    if (!employeeNumbers.has(employeeNo)) throw new Error("একজন কর্মচারী নির্বাচন করুন।");
                    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
                        throw new Error("সঠিক মাস নির্বাচন করুন।");
                    }

                    const query = new URLSearchParams({
                        select: "employee_no,salary_month,payable_salary,basic_salary,allowances,deductions,net_pay,status,payment_method,house_rent_allowance,medical_allowance,conveyance_allowance,special_allowance,others_allowance,employee_provident_fund,income_tax,health_insurance,absent_amount,lunch_bill,excess_mobile_bill,loan_repayment,other_deductions,working_days,present_days,leave_days,absent_days,remarks",
                        employee_no: "eq." + employeeNo,
                        salary_month: "eq." + month,
                        payment_method: "eq." + paymentMethod
                    });

                    const response = await fetch(
                        SUPABASE_URL + "/rest/v1/" + salaryRecordsTable() + "?" + query,
                        { headers: apiHeaders() }
                    );

                    if (!response.ok) {
                        throw new Error("বেতন স্লিপের অনুরোধ ব্যর্থ হয়েছে: " + await response.text());
                    }

                    const rows = await response.json();
                    slipResult.replaceChildren();

                    if (!rows.length) {
                        slipResult.textContent = "এই কর্মচারীর নির্বাচিত মাসে " + (paymentMethod === "BANK" ? "ব্যাংক" : paymentMethod === "CASH" ? "নগদ" : "রকেট") + " পদ্ধতিতে কোনো বেতনের রেকর্ড পাওয়া যায়নি।";
                        return;
                    }

                    const record = rows[0];
                    const employee = { ...(employeeInfo.get(employeeNo) || {}) };
                    const privateResponse = await fetch(`${SUPABASE_URL}/functions/v1/admin-employee-private`, {
                        method: "POST",
                        headers: apiHeaders(),
                        body: JSON.stringify({ source: activeSalarySource, employee_no: String(employeeNo) })
                    });
                    const privateResult = await privateResponse.json();
                    if (!privateResponse.ok || !privateResult.success || !privateResult.employee) {
                        throw new Error(privateResult.error || "কর্মচারীর ব্যাংক-সংক্রান্ত তথ্য লোড করা যায়নি।");
                    }
                    employee.bank_name = privateResult.employee.bank_name || "";
                    employee.account_no = privateResult.employee.account_no || "";

                    const safe = value => String(value ?? "—").replace(
                        /[&<>"']/g,
                        char => ({
                            "&": "&amp;",
                            "<": "&lt;",
                            ">": "&gt;",
                            '"': "&quot;",
                            "'": "&#39;"
                        })[char]
                    );

                    const formatPayslipDigits = value => {
                        const text = String(value ?? "");
                        return window.DEKKO_LANGUAGE === "bn"
                            ? text.replace(/[0-9]/g, digit => "০১২৩৪৫৬৭৮৯"[Number(digit)])
                            : text;
                    };

                    const amount = value =>
                        Number(value || 0).toLocaleString(
                            window.DEKKO_LANGUAGE === "bn" ? "bn-BD" : "en-BD", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });
                    const formatPayslipValue = value => {
                        const text = String(value ?? "—").trim();
                        return /^[1-9]$/.test(text)
                            ? text.padStart(2, "0")
                            : value;
                    };

                    const getEmployeeValue = (...keys) => {
                        for (const key of keys) {
                            const value = employee[key];
                            if (value !== undefined && value !== null && value !== "") {
                                return value;
                            }
                        }
                        return "—";
                    };

                    const payslipDateLocale = window.DEKKO_LANGUAGE === "bn" ? "bn-BD" : "en-GB";
                    const monthDate = new Date(record.salary_month + "-01T12:00:00");
                    const monthName = Number.isNaN(monthDate.getTime())
                        ? record.salary_month
                        : monthDate.toLocaleDateString(payslipDateLocale, {
                            month: "long",
                            year: "numeric"
                        });

                    const year = Number(String(record.salary_month).slice(0, 4));
                    const monthNumber = Number(String(record.salary_month).slice(5, 7));
                    const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();

                    const period = Number.isNaN(monthDate.getTime())
                        ? formatPayslipDigits(record.salary_month)
                        : formatPayslipDigits("01") + " " + monthDate.toLocaleDateString(payslipDateLocale, {
                            month: "short",
                            year: "numeric"
                        }) + " – " + formatPayslipDigits(lastDay) + " " +
                        monthDate.toLocaleDateString(payslipDateLocale, {
                            month: "short",
                            year: "numeric"
                        });

                    const payableSalary = Number(record.payable_salary || 0);
                    const basic = Number(record.basic_salary || 0);
                    const houseRent = Number(record.house_rent_allowance || 0);
                    const medical = Number(record.medical_allowance || 0);
                    const conveyance = Number(record.conveyance_allowance || 0);
                    const othersAllowance = Number(record.others_allowance || 0);

                    const providentFund = Number(record.employee_provident_fund || 0);
                    const incomeTax = Number(record.income_tax || 0);
                    const healthInsurance = Number(record.health_insurance || 0);
                    const absentAmount = Number(record.absent_amount || 0);
                    const lunchBill = Number(record.lunch_bill || 0);
                    const excessMobileBill = Number(record.excess_mobile_bill || 0);
                    const loanRepayment = Number(record.loan_repayment || 0);
                    const otherDeductions = Number(record.other_deductions || 0);

                    const storedAllowances = Number(record.allowances || 0);
                    const storedDeductions = Number(record.deductions || 0);

                    const hasEarningComponents =
                        houseRent !== 0 || medical !== 0 ||
                        conveyance !== 0 || othersAllowance !== 0;

                    const hasDeductionComponents =
                        providentFund !== 0 || incomeTax !== 0 ||
                        healthInsurance !== 0 || absentAmount !== 0 ||
                        lunchBill !== 0 || excessMobileBill !== 0 ||
                        loanRepayment !== 0 || otherDeductions !== 0;

                    const legacyAllowances = payableSalary > 0
                        ? 0
                        : (!hasEarningComponents ? storedAllowances : 0);

                    const legacyDeductions =
                        !hasDeductionComponents ? storedDeductions : 0;

                    const allowances =
                        houseRent + medical + conveyance + othersAllowance;
                    const deductions = providentFund + incomeTax + healthInsurance +
                        absentAmount + lunchBill + excessMobileBill +
                        loanRepayment + otherDeductions;

                    const totalEarnings = payableSalary > 0
                        ? payableSalary + othersAllowance
                        : basic + allowances + legacyAllowances;
                    const totalDeductions = deductions + legacyDeductions;
                    const savedNetPay = Number(record.net_pay || 0);
                    const netPay = savedNetPay !== 0
                        ? savedNetPay
                        : totalEarnings - totalDeductions;

                    function wordsUnderThousand(number) {
                        const ones = [
                            "Zero", "One", "Two", "Three", "Four", "Five",
                            "Six", "Seven", "Eight", "Nine", "Ten", "Eleven",
                            "Twelve", "Thirteen", "Fourteen", "Fifteen",
                            "Sixteen", "Seventeen", "Eighteen", "Nineteen"
                        ];
                        const tens = [
                            "", "", "Twenty", "Thirty", "Forty", "Fifty",
                            "Sixty", "Seventy", "Eighty", "Ninety"
                        ];
                        let result = "";

                        if (number >= 100) {
                            result += ones[Math.floor(number / 100)] + " Hundred";
                            number %= 100;
                            if (number) result += " ";
                        }

                        if (number >= 20) {
                            result += tens[Math.floor(number / 10)];
                            number %= 10;
                            if (number) result += " " + ones[number];
                        } else if (number > 0 || !result) {
                            result += ones[number];
                        }

                        return result;
                    }

                    function amountInWords(value) {
                        if (window.DEKKO_LANGUAGE === "bn") return amountInBanglaWords(value, true);
                        let number = Math.floor(Math.abs(value));
                        if (number === 0) return "Zero Taka Only";

                        const groups = [
                            [10000000, "Crore"],
                            [100000, "Lakh"],
                            [1000, "Thousand"],
                            [1, ""]
                        ];
                        const parts = [];

                        for (const [size, label] of groups) {
                            if (number >= size) {
                                const count = Math.floor(number / size);
                                number %= size;
                                parts.push(
                                    wordsUnderThousand(count) +
                                    (label ? " " + label : "")
                                );
                            }
                        }

                        return parts.join(" ") + " Taka Only.";
                    }

                    const optionalDetails = [
                        ["পদবি", getEmployeeValue("designation", "job_title")],
                        ["যোগদানের তারিখ", (() => {
                            const value = getEmployeeValue("joining_date", "date_of_joining", "date_joined");
                            const date = String(value ?? "").slice(0, 10);
                            return /^\d{4}-\d{2}-\d{2}$/.test(date)
                                ? formatPayslipDigits(date.slice(8, 10) + "-" + date.slice(5, 7) + "-" + date.slice(0, 4))
                                : value;
                        })()],
                        ["কর্মদিবস", formatPayslipDigits(record.working_days ?? "-")],
                        ["উপস্থিতির দিন", formatPayslipDigits(record.present_days ?? "-")],
                        ["ছুটির দিন", formatPayslipDigits(record.leave_days ?? "-")],
                        ["অনুপস্থিতির দিন", formatPayslipDigits(record.absent_days ?? "-")]
                    ];

                    const detail = (label, value, showEmpty = false) => {
                        if (!showEmpty && (value === undefined || value === null || value === "" || value === "—")) return "";
                        return `<div class="payslip-detail">
                            <span>${safe(label)}</span>
                            <strong>${safe(formatPayslipValue(value))}</strong>
                        </div>`;
                    };

                    const infoTable = (rows) => `
                        <table class="payslip-info-table">
                            <tbody>
                                ${rows.map(([label, value, showEmpty = false]) => {
                                    if (!showEmpty && (value === undefined || value === null || value === "" || value === "—")) return "";
                                    return `<tr>
                                        <th>${safe(label)}</th>
                                        <td>${safe(formatPayslipValue(value))}</td>
                                    </tr>`;
                                }).join("")}
                            </tbody>
                        </table>
                    `;

                    const employeeCompany = String(
                        getEmployeeValue("company", "company_name")
                    ).trim().toLowerCase();

                    const payslipLogo = employeeCompany.includes("agami")
                        ? "assets/logo/Agami%20New%20Logo.png"
                        : employeeCompany.includes("niraan")
                            ? "assets/logo/Niraan%20Logo.png"
                            : "assets/logo/Dekko%20New%20Logo.png";

                    const payslipLogoAlt = employeeCompany.includes("agami")
                        ? "Agami Logo"
                        : employeeCompany.includes("niraan")
                            ? "Niraan Logo"
                            : "Dekko Logo";

                    const payslipText = (bn, en) => window.DEKKO_LANGUAGE === "bn" ? bn : en;
slipResult.innerHTML = `
                        <article class="professional-payslip">
                            <header class="payslip-company">
    <img src="${payslipLogo}" alt="${payslipLogoAlt}" class="payslip-company-logo">
    <div class="payslip-company-text">
        <h2>Dekko Accessories Ltd.</h2>
        <p class="payslip-address">${window.DEKKO_LANGUAGE === "bn"
            ? (activeSalarySource === "factory"
                ? "কারখানা: সিংগাইর রোড, হেমায়েতপুর, সাভার"
                : "শিমান্ত শম্ভার (৮ম তলা), রোড নং ২, ধানমন্ডি, ঢাকা-১২০৫")
            : (activeSalarySource === "factory"
                ? "Factory: Singair Road, Hemayetpur, Savar"
                : "Head Office: Shimanto Shambhar (8th Floor), Road No. 2, Dhanmondi, Dhaka-1205")}</p>
        <p class="payslip-contact"><span>${window.DEKKO_LANGUAGE === "bn" ? "ফোন:" : "Phone:"}</span> ${formatPayslipDigits("+880 9666774400")} <span>|</span> www.dekkolegacy.com</p>
    </div>
</header>
<div class="payslip-heading">
    <h3>${payslipText("বেতন স্লিপ", "Salary Slip")}</h3>
    <div class="payslip-period-row">
        <p><span>${payslipText("বেতনের মাস:", "Salary Month:")}</span> ${safe(monthName)}</p>
        <span class="payslip-status-label">${payslipText("পরিশোধের মাধ্যম:", "Payment Method:")}</span>
<span class="payslip-status">${String(record.payment_method || "BANK").toUpperCase() === "MOBILE WALLET (ROCKET)" ? '<img class="rocket-payslip-logo" src="assets/icons/rocket-logo.png" alt="Rocket"> ' : String(record.payment_method || "BANK").toUpperCase() === "CASH" ? "৳ " : "🏛️ "}${safe(record.payment_method === "CASH" ? payslipText("নগদ", "Cash") : record.payment_method === "Mobile Wallet (Rocket)" ? "Rocket" : "Bank")}</span>
    </div>
</div>
<section class="payslip-section payslip-employee-section">
                                <h4><span aria-hidden="true">👤</span> ${payslipText("কর্মচারী ও উপস্থিতির তথ্য", "Employee & Attendance Details")}</h4>
                                <div class="payslip-info-tables-grid">
                                    ${infoTable([
                                        [payslipText("কর্মচারী আইডি", "Employee ID"), record.employee_no || employee.employee_no || "—"],
                                        [payslipText("কর্মচারীর নাম", "Employee Name"), getEmployeeDisplayName(employee)],
                                        [payslipText("পদবি", "Designation"), optionalDetails[0][1]],
                                        [payslipText("বিভাগ", "Department"), employee.department || "—"],
                                        [payslipText("যোগদানের তারিখ", "Joining Date"), optionalDetails[1][1]],
                                        [payslipText("বেতনকাল", "Salary Period"), period]
                                    ])}
                                    ${infoTable([
                                        [payslipText("ব্যাংকের নাম", "Bank Name"), getEmployeeValue("bank_name"), true],
                                        [payslipText("অ্যাকাউন্ট নম্বর", "Account Number"), getEmployeeValue("account_no"), true],
                                        [payslipText("কর্মদিবস", "Working Days"), optionalDetails[2][1]],
                                        [payslipText("উপস্থিতির দিন", "Present Days"), optionalDetails[3][1]],
                                        [payslipText("ছুটির দিন", "Leave Days"), optionalDetails[4][1]],
                                        [payslipText("অনুপস্থিতির দিন", "Absent Days"), optionalDetails[5][1]]
                                    ])}
                                </div>
                            </section>

                            <div class="payslip-components-grid">
<section class="payslip-section">
                                <h4><span aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.15em;display:inline-block;">
<path d="M23 9 Q32 15 41 9 L46 19 Q58 29 54 45 Q51 59 32 59 Q13 59 10 45 Q6 29 18 19 Z" fill="#F5C542" stroke="#A87516" stroke-width="2.5"/>
<path d="M23 9 Q32 15 41 9 L44 17 Q32 22 20 17 Z" fill="#D99D25" stroke="#A87516" stroke-width="2"/>
<text x="32" y="43" text-anchor="middle" font-size="25" font-weight="bold" fill="#68430D">৳</text>
</svg></span> ${payslipText("আয়", "Earnings")}</h4>
                                <table class="payslip-table">
                                    <thead>
                                        <tr><th>${payslipText("বিবরণ", "Description")}</th><th>${payslipText("পরিমাণ", "Amount")}</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>${payslipText("মূল বেতন", "Basic Salary")}</td><td>${amount(basic)}</td></tr>
                                        <tr><td>${payslipText("বাড়ি ভাড়া ভাতা", "House Rent Allowance")}</td><td>${amount(houseRent)}</td></tr>
                                        <tr><td>${payslipText("চিকিৎসা ভাতা", "Medical Allowance")}</td><td>${amount(medical)}</td></tr>
                                        <tr><td>${payslipText("যাতায়াত ভাতা", "Conveyance Allowance")}</td><td>${Number(conveyance) ? amount(conveyance) : "-"}</td></tr>
                                        <tr><td>${payslipText("প্রদেয় বেতন", "Payable Salary")}</td><td>${Number(payableSalary) ? amount(payableSalary) : "-"}</td></tr>
                                        <tr><td>${payslipText("অন্যান্য ভাতা", "Other Allowances")}</td><td>${Number(othersAllowance) ? amount(othersAllowance) : "-"}</td></tr>
                                        ${legacyAllowances ? `<tr><td>${payslipText("অন্যান্য ভাতা (পুরোনো রেকর্ড)", "Other Allowances (Legacy Record)")}</td><td>${amount(legacyAllowances)}</td></tr>` : ""}
                                        <tr class="payslip-total-row"><td>${payslipText("মোট আয়", "Total Earnings")}</td><td>${Number(totalEarnings) ? amount(totalEarnings) : "-"}</td></tr>
                                    </tbody>
                                </table>
                            </section>

                            <section class="payslip-section">
                                <h4><span aria-hidden="true">⛔</span> কর্তন</h4>
                                <table class="payslip-table">
                                    <thead>
                                        <tr><th>${payslipText("বিবরণ", "Description")}</th><th>${payslipText("পরিমাণ", "Amount")}</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>${payslipText("অনুপস্থিতির জন্য কর্তন", "Absent Deduction")}</td><td>${Number(absentAmount) ? amount(absentAmount) : "-"}</td></tr>
                                        <tr><td>${payslipText("অগ্রিম আয়কর (AIT)", "Advance Income Tax (AIT)")}</td><td>${Number(incomeTax) ? amount(incomeTax) : "-"}</td></tr>
                                        <tr><td>${payslipText("দুপুরের খাবারের বিল", "Lunch Bill")}</td><td>${Number(lunchBill) ? amount(lunchBill) : "-"}</td></tr>
                                        <tr><td>${payslipText("অতিরিক্ত মোবাইল বিল", "Excess Mobile Bill")}</td><td>${Number(excessMobileBill) ? amount(excessMobileBill) : "-"}</td></tr>
                                        ${providentFund ? `<tr><td>${payslipText("কর্মচারী প্রভিডেন্ট ফান্ড (পুরোনো রেকর্ড)", "Employee Provident Fund (Legacy Record)")}</td><td>${amount(providentFund)}</td></tr>` : ""}
                                        ${healthInsurance ? `<tr><td>${payslipText("স্বাস্থ্য বীমা (পুরোনো রেকর্ড)", "Health Insurance (Legacy Record)")}</td><td>${amount(healthInsurance)}</td></tr>` : ""}
                                        <tr><td>${payslipText("ঋণ পরিশোধ", "Loan Repayment")}</td><td>${Number(loanRepayment) ? amount(loanRepayment) : "-"}</td></tr>
                                        <tr><td>${payslipText("অন্যান্য কর্তন", "Other Deductions")}</td><td>${Number(otherDeductions) ? amount(otherDeductions) : "-"}</td></tr>
                                        ${legacyDeductions ? `<tr><td>${payslipText("কর্তন (পুরোনো রেকর্ড)", "Deductions (Legacy Record)")}</td><td>${amount(legacyDeductions)}</td></tr>` : ""}
                                        <tr class="payslip-total-row"><td>${payslipText("মোট কর্তন", "Total Deductions")}</td><td>${Number(totalDeductions) ? amount(totalDeductions) : "-"}</td></tr>
                                    </tbody>
                                </table>
                            </section>

                                                        </div>

                            ${`<section class="payslip-remarks"><p><strong class="payslip-remarks-label">${payslipText("মন্তব্য:", "Remarks:")}</strong><span class="payslip-remarks-text">${record.remarks && String(record.remarks).trim() ? safe(record.remarks) : "-"}</span></p></section>`}

<div class="payslip-net-summary">
    <section class="payslip-net">
        <span>${payslipText("নিট প্রদেয় বেতন (টাকা)", "Net Pay (Taka)")}</span>
        <strong>${Number(netPay) ? amount(netPay) : "-"}</strong>
    </section>
    <section class="payslip-words">
        <p><strong>${payslipText("কথায় নিট প্রদেয় বেতন:", "Net Pay in Words:")}</strong> ${Number(netPay) ? safe(amountInWords(netPay)) : "-"}</p>
    </section>
</div>

                            <footer class="payslip-footer">
    <p class="payslip-disclaimer">${payslipText("এই বেতন স্লিপটি সিস্টেম থেকে তৈরি করা হয়েছে। যেকোনো প্রয়োজনে মানবসম্পদ বিভাগের সঙ্গে যোগাযোগ করুন।", "This payslip has been generated by the system. Please contact the Human Resources Department for any assistance.")}</p>
    <div class="payslip-signature">
        <img class="payslip-authorized-signature-image"
             src="assets/logo/Authorized%20Signature.png"
             alt="${payslipText("অনুমোদিত স্বাক্ষর", "Authorized Signature")}">
        <div class="payslip-signature-line"></div>
        <strong>${payslipText("অনুমোদিত স্বাক্ষর", "Authorized Signature")}</strong>
        <span>${payslipText("মানবসম্পদ বিভাগ", "Human Resources Department")}</span>
    </div>
</footer>
                        </article>
                    `;

                    const page = $("paySlipPage");
                    const pageContent = $("paySlipPageContent");
                    const salaryPage = $("salaryPage");

                    if (!page || !pageContent || !salaryPage) {
                        throw new Error("বেতন স্লিপের পৃষ্ঠা খোলা যায়নি।");
                    }

                    const root = document.documentElement;
                    const isAndroidPayslip = root.classList.contains("dekko-android-app");
                    if (isAndroidPayslip) {
                        const salarySheet = Array.from(document.styleSheets).find(sheet =>
                            sheet.href && sheet.href.includes("salary-layout.css")
                        );
                        root.__androidPayslipMediaRules = [];
                        if (salarySheet) {
                            try {
                                Array.from(salarySheet.cssRules).forEach(rule => {
                                    if (rule.type === CSSRule.MEDIA_RULE &&
                                        /max-width/i.test(rule.conditionText || rule.media.mediaText)) {
                                        root.__androidPayslipMediaRules.push({
                                            rule: rule,
                                            media: rule.media.mediaText
                                        });
                                        rule.media.mediaText = "not all";
                                    }
                                });
                            } catch (error) {
                                console.error("Could not temporarily disable Payslip mobile rules:", error);
                            }
                        }

                        page.classList.add("android-payslip-scaled");
                        pageContent.innerHTML = `<div class="android-payslip-scale-frame">${slipResult.innerHTML}</div>`;

                        const frame = pageContent.querySelector(".android-payslip-scale-frame");
                        const updatePayslipScale = () => {
                            if (!frame || !pageContent.isConnected) return;
                            const scale = Math.min(1, pageContent.clientWidth / 780);
                            frame.style.transform = `scale(${scale})`;
                            pageContent.style.height = `${frame.offsetHeight * scale}px`;
                        };
                        root.__androidPayslipResizeHandler = updatePayslipScale;
                        window.addEventListener("resize", updatePayslipScale);
                        requestAnimationFrame(updatePayslipScale);
                    } else {
                        pageContent.innerHTML = slipResult.innerHTML;
                    }
                    $("salaryManagement").style.display = "none";
                    $("salaryPage").style.display = "none";

                    const salaryBackButton = $("salaryBackButton");
                    const salaryPageHeading = $("salaryPageHeading");
                    if (salaryBackButton) salaryBackButton.style.setProperty("display", "none", "important");
                    if (salaryPageHeading) salaryPageHeading.style.display = "none";

                    page.style.display = "block";
                    window.scrollTo(0, 0);

                    const printButton = $("printPaySlipButton");
                    if (printButton) printButton.style.display = "inline-block";
                } catch (error) {
                    slipResult.textContent = error.message;
                }
            });
        }

        const printButton = $("printPaySlipButton");
        if (printButton) {
            printButton.addEventListener("click", function () {
                window.print();
            });
        }

        const paySlipPageBackButton = $("paySlipPageBackButton");
        if (paySlipPageBackButton) {
            paySlipPageBackButton.addEventListener("click", function () {
                const page = $("paySlipPage");
                const salaryPage = $("salaryPage");
                if (page) page.style.display = "none";

                const slipResult = $("paySlipResult");
                if (slipResult) slipResult.innerHTML = "";

                if (salaryPage) salaryPage.style.display = "block";
                const salaryManagement = $("salaryManagement");
                if (salaryManagement) salaryManagement.style.display = "block";

                const salaryBackButton = $("salaryBackButton");
                const salaryPageHeading = $("salaryPageHeading");
                if (salaryBackButton) salaryBackButton.style.removeProperty("display");
                if (salaryPageHeading) salaryPageHeading.style.removeProperty("display");

                const root = document.documentElement;
                if (root.__androidPayslipResizeHandler) {
                    window.removeEventListener("resize", root.__androidPayslipResizeHandler);
                    delete root.__androidPayslipResizeHandler;
                }
                if (root.__androidPayslipMediaRules) {
                    root.__androidPayslipMediaRules.forEach(item => {
                        item.rule.media.mediaText = item.media;
                    });
                    delete root.__androidPayslipMediaRules;
                }
                if (page) page.classList.remove("android-payslip-scaled");
                const pageContent = $("paySlipPageContent");
                if (pageContent) pageContent.style.height = "";
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        const clearDoublePayslip = () => {
            const page = $("paySlipPage");
            const content = $("paySlipPageContent");
            page?.classList.remove("payslip-double-print-mode");
            content?.querySelector(".payslip-double-print")?.remove();
            document.getElementById("payslipDoublePageStyle")?.remove();
        };

        const singlePrintButton = $("paySlipPagePrintSingleButton");
        if (singlePrintButton) {
            singlePrintButton.addEventListener("click", function () {
                clearDoublePayslip();

                if (document.documentElement.classList.contains("dekko-android-app")) {
                    if (window.AndroidPaySlipPdf &&
                        typeof window.AndroidPaySlipPdf.downloadPaySlipPdf === "function") {
                        window.AndroidPaySlipPdf.downloadPaySlipPdf();
                    } else {
                        alert("Android PDF printing is unavailable. Please reopen the app and try again.");
                    }
                    return;
                }
                window.print();
            });
        }

        const doublePrintButton = $("paySlipPagePrintDoubleButton");
        if (doublePrintButton) {
            doublePrintButton.addEventListener("click", function () {
                clearDoublePayslip();

                const page = $("paySlipPage");
                const content = $("paySlipPageContent");
                const original = content?.querySelector(".professional-payslip");

                if (!page || !content || !original) {
                    alert("Pay Slip is not ready for printing.");
                    return;
                }

                const printArea = document.createElement("div");
                printArea.className = "payslip-double-print";

                ["ADMIN COPY", "EMPLOYEE COPY"].forEach(label => {
                    const copy = document.createElement("div");
                    copy.className = "payslip-double-copy";

                    const payslipClone = original.cloneNode(true);
                    const payslipHeading = payslipClone.querySelector(".payslip-heading");
                    const heading = document.createElement("div");

                    heading.className = "payslip-copy-label";
                    heading.textContent = label;

                    if (payslipHeading) {
                        const periodRow = payslipHeading.querySelector(".payslip-period-row");
                        if (periodRow) {
                            payslipHeading.insertBefore(heading, periodRow);
                        } else {
                            payslipHeading.appendChild(heading);
                        }
                    }

                    copy.appendChild(payslipClone);
                    printArea.appendChild(copy);
                });

                const pageStyle = document.createElement("style");
                pageStyle.id = "payslipDoublePageStyle";
                pageStyle.textContent = "@page { size: A4 landscape; margin: 8mm; }";
                document.head.appendChild(pageStyle);

                content.appendChild(printArea);
                page.classList.add("payslip-double-print-mode");

                if (document.documentElement.classList.contains("dekko-android-app")) {
                    if (window.AndroidPaySlipPdf &&
                        typeof window.AndroidPaySlipPdf.downloadPaySlipPdfLandscape === "function") {
                        window.AndroidPaySlipPdf.downloadPaySlipPdfLandscape();
                    } else {
                        alert("Android Landscape PDF printing is unavailable. Please rebuild the app.");
                    }
                    return;
                }

                const cleanup = () => {
                    clearDoublePayslip();
                    window.removeEventListener("afterprint", cleanup);
                };
                window.addEventListener("afterprint", cleanup);
                window.print();
            });
        }
    });
})();


if (departmentFilter) {
    departmentFilter.addEventListener("change", function () {
        const selectedDepartment = this.value;
        const selectedDesignation = designationFilter ? designationFilter.value : "";
        const selectedBloodGroup = bloodGroupFilter ? bloodGroupFilter.value : "";
        const searchText = searchInput.value.toLowerCase().trim();

        const filtered = employees.filter(employee => {
            const matchesDesignation = !selectedDesignation ||
                normalizeDesignation(employee.designation) === selectedDesignation;
            const matchesBloodGroup = !selectedBloodGroup ||
                String(employee.blood_group || "").trim().toUpperCase() === selectedBloodGroup;
            const matchesDepartment = !selectedDepartment ||
                String(employee.department || "Other").trim().toLowerCase() === selectedDepartment.toLowerCase();

            const text = `${employee.employee_name || ""} ${employee.employee_name_bangla || ""} ${employee.employee_no || ""} ${employee.company || ""} ${employee.department || ""} ${employee.designation || ""}`;
            const matchesSearch = !searchText || text.toLowerCase().includes(searchText);

            return matchesDesignation && matchesBloodGroup && matchesDepartment && matchesSearch;
        });

        showEmployees(filtered);
    });
}

if (bloodGroupFilter) {
    bloodGroupFilter.addEventListener("change", function () {
        const selectedBloodGroup = this.value;
        const selectedDepartment = departmentFilter ? departmentFilter.value : "";
        const selectedDesignation = designationFilter ? designationFilter.value : "";
        const searchText = searchInput.value.toLowerCase().trim();

        const filtered = employees.filter(employee => {
            const matchesDesignation = !selectedDesignation ||
                normalizeDesignation(employee.designation) === selectedDesignation;
            const matchesBloodGroup = !selectedBloodGroup ||
                String(employee.blood_group || "").trim().toUpperCase() === selectedBloodGroup;
            const text = `${employee.employee_name || ""} ${employee.employee_name_bangla || ""} ${employee.employee_no || ""} ${employee.company || ""} ${employee.department || ""} ${employee.designation || ""}`;
            const matchesSearch = !searchText || text.toLowerCase().includes(searchText);
            return matchesDesignation &&
                matchesBloodGroup &&
                (!selectedDepartment ||
                    String(employee.department || "Other").trim().toLowerCase() === selectedDepartment.toLowerCase()) &&
                matchesSearch;
        });

        showEmployees(filtered);
    });
}



/* HOLIDAY CALENDAR DATA AND DISPLAY LOGIC */
(function () {
    "use strict";

    const $ = id => document.getElementById(id);
    const yearSelect = $("holidayCalendarYear");
    const monthButtons = $("holidayCalendarMonths");
    const status = $("holidayCalendarStatus");
    const summary = $("holidayCalendarSummary");
    const grid = $("holidayCalendarGrid");
    const monthTitle = $("holidayCalendarMonthTitle");
    const holidayPage = $("holidayCalendarPage");
    const eventList = $("holidayCalendarEventList");

    if (!yearSelect || !monthButtons || !grid || !summary || !monthTitle || !holidayPage || !eventList) return;

    const MONTHS = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let selectedYear = new Date().getFullYear();
    let selectedMonth = new Date().getMonth();
    let calendarRecords = [];
    let loadRequest = 0;

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function dateKey(year, month, day) {
        return year + "-" +
            String(month + 1).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");
    }

    function recordsForDate(key) {
        return calendarRecords.filter(record => record.event_date === key);
    }

    function dayInfo(year, month, day) {
        const key = dateKey(year, month, day);
        const records = recordsForDate(key);
        const date = new Date(year, month, day);
        const special = records.some(r => r.event_type === "Special Working Day");
        const government = !special &&
            records.some(r => r.event_type === "Government");
        const office = !special && (
            records.some(r => r.event_type === "Office") ||
            (
                date.getDay() === 6 &&
                day !== 8 &&
                (day === 1 || day > 8)
            )
        );
        const weekly = !special && (
            date.getDay() === 5 ||
            (records.some(r => r.event_type === "Weekly") &&
             date.getDay() !== 6)
        );
        return {
            key,
            records,
            special,
            government,
            office,
            weekly,
            holiday: !special && (government || office || weekly)
        };
    }

    function buildYearSelector() {
        yearSelect.replaceChildren();
        for (let year = selectedYear - 2; year <= selectedYear + 2; year++) {
            const option = document.createElement("option");
            option.value = String(year);
            option.textContent = window.DekkoLanguage?.get?.() === "bn"
                ? toBanglaDigits(year)
                : String(year);
            yearSelect.appendChild(option);
        }
        yearSelect.value = String(selectedYear);
    }

    function buildMonthButtons() {
        const BANGLA_MONTHS = [
            "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
            "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
        ];
        const isBangla = window.DekkoLanguage?.get?.() === "bn";

        monthButtons.innerHTML = MONTHS.map((name, index) =>
            '<button type="button" class="holiday-calendar-month' +
            (index === selectedMonth ? ' active' : '') +
            '" data-month="' + index + '">' +
            (isBangla ? BANGLA_MONTHS[index] : name) + '</button>'
        ).join("");

        monthButtons.querySelectorAll("[data-month]").forEach(button => {
            button.addEventListener("click", () => {
                selectedMonth = Number(button.dataset.month);
                renderCalendar();
            });
        });
    }

    function renderSummary(daysInMonth) {
        let governmentDays = 0;
        let officeDays = 0;
        let weeklyDays = 0;
        let totalHolidays = 0;

        for (let day = 1; day <= daysInMonth; day++) {
            const info = dayInfo(selectedYear, selectedMonth, day);
            if (info.government) governmentDays++;
            if (info.office) officeDays++;
            if (info.weekly) weeklyDays++;
            if (info.holiday) totalHolidays++;
        }

        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        const banglaLabels = {
            "Government Holidays": "সরকারি ছুটি",
            "Weekly Holidays": "সাপ্তাহিক ছুটি",
            "Office Holidays": "অফিস ছুটি",
            "Total Holidays": "মোট ছুটি",
            "Working Days": "কর্মদিবস"
        };

        const items = [
            ["Government Holidays", governmentDays],
            ["Weekly Holidays", weeklyDays],
            ["Office Holidays", officeDays],
            ["Total Holidays", totalHolidays],
            ["Working Days", daysInMonth - totalHolidays]
        ];

        summary.innerHTML = items.map(item =>
            '<div class="holiday-summary-item"><strong>' +
            (isBangla ? toBanglaDigits(item[1]) : item[1]) +
            '</strong><span>' +
            (isBangla ? banglaLabels[item[0]] : item[0]) +
            '</span></div>'
        ).join("");
    }

    function renderGrid(daysInMonth) {
        const firstWeekday = new Date(
            selectedYear, selectedMonth, 1
        ).getDay();

        const cells = [];
        for (let i = 0; i < firstWeekday; i++) {
            cells.push('<div class="holiday-calendar-day empty" aria-hidden="true"></div>');
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const info = dayInfo(selectedYear, selectedMonth, day);
            let classes = "holiday-calendar-day";
            const labels = [];

            if (info.special) {
                classes += " special-working";
                labels.push(window.DekkoLanguage?.get?.() === "bn" ? "বিশেষ কর্মদিবস" : "Special Working Day");
            } else {
                if (info.government) {
                    classes += " government";
                    labels.push(window.DekkoLanguage?.get?.() === "bn" ? "সরকারি ছুটি" : "Government Holiday");
                }
                if (info.office) {
                    classes += " office";
                    labels.push(window.DekkoLanguage?.get?.() === "bn" ? "অফিস ছুটি" : "Office Holiday");
                }
                if (info.weekly) {
                    if (!info.government && !info.office) {
                        classes += " weekly";
                    } else {
                        classes += " mixed";
                    }

                }
            }

            cells.push(
                '<div class="' + classes + '" data-date="' + info.key + '">' +
                '<span class="day-number">' +
                (window.DekkoLanguage?.get?.() === "bn"
                    ? toBanglaDigits(day)
                    : day) + '</span>' +
                labels.map(label =>
                    '<span class="day-label">' + escapeHTML(label) + '</span>'
                ).join("") +
                '</div>'
            );
        }

        grid.innerHTML = cells.join("");
    }

    function renderEvents(daysInMonth) {
        const groups = {
            government: [],
            office: [],
            weekly: [],
            other: []
        };

        function renderEntry(day, info, category) {
            const date = new Date(info.key + "T00:00:00");
            const isBangla = window.DekkoLanguage?.get?.() === "bn";
            const readableDate = date.toLocaleDateString(
                isBangla ? "bn-BD" : "en-GB",
                { day: "numeric", month: "long", year: "numeric" }
            );

            const titles = info.records
                .map(record => record.title)
                .filter(Boolean);

            const title = titles.length
                ? titles.join(" · ")
                : category;

            const isCategoryHoliday = [
                "Government Holiday",
                "Office Holiday",
                "Weekly Holiday"
            ].includes(category);
            const isSpecialWorkingDay = category === "Special Working Day";

            const displayHeading = (isCategoryHoliday || isSpecialWorkingDay)
                ? readableDate + " (" + date.toLocaleDateString(
                    isBangla ? "bn-BD" : "en-US",
                    { weekday: "long" }
                ) + ")"
                : readableDate + " — " + title;

            const governmentNames = category === "Government Holiday"
                ? info.records
                    .filter(record => record.event_type === "Government")
                    .map(record => record.title)
                    .filter(Boolean)
                    .map(name =>
                        '<p class="holiday-calendar-event-title">' +
                        escapeHTML(name) + '</p>'
                    )
                    .join("")
                : "";

            const descriptions = info.records
                .map(record => record.description)
                .filter(Boolean)
                .map(text => '<p>' + escapeHTML(text) + '</p>')
                .join("");

            const actions = window.holidayCalendarIsAdmin
                ? info.records.map(record =>
                    '<div class="holiday-calendar-event-actions">' +
                    '<button type="button" data-calendar-edit="' +
                    escapeHTML(record.id) + '">' +
                    (isBangla ? "সম্পাদনা" : "Edit") + '</button>' +
                    '<button type="button" data-calendar-delete="' +
                    escapeHTML(record.id) + '">' +
                    (isBangla ? "মুছুন" : "Delete") + '</button>' +
                    '</div>'
                ).join("")
                : "";

            return '<article class="holiday-calendar-event">' +
                '<strong>' + escapeHTML(displayHeading) + '</strong>' +
                governmentNames +
                (isSpecialWorkingDay
                    ? '<p>' + escapeHTML(
                        (isBangla ? "বিশেষ কর্মদিবস" : category) +
                        (titles.length ? ' — ' + titles.join(" · ") : '')
                    ) + '</p>'
                    : (!isCategoryHoliday && category
                        ? '<p>' + escapeHTML(category) + '</p>'
                        : '')) +
                (isCategoryHoliday ? '' : descriptions) + actions + '</article>';
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const info = dayInfo(selectedYear, selectedMonth, day);

            if (!info.holiday && !info.special && !info.records.length) {
                continue;
            }

            if (info.special) {
                groups.other.push(
                    renderEntry(day, info, "Special Working Day")
                );
                continue;
            }

            let assigned = false;

            if (info.government) {
                groups.government.push(
                    renderEntry(day, info, "Government Holiday")
                );
                assigned = true;
            }

            if (info.office) {
                groups.office.push(
                    renderEntry(day, info, "Office Holiday")
                );
                assigned = true;
            }

            if (info.weekly) {
                groups.weekly.push(
                    renderEntry(day, info, "Weekly Holiday")
                );
                assigned = true;
            }

            if (!assigned && info.records.length) {
                groups.other.push(renderEntry(day, info, ""));
            }
        }

        const targets = {
            government: "holidayGovernmentList",
            office: "holidayOfficeList",
            weekly: "holidayWeeklyList"
        };

        Object.entries(targets).forEach(([group, id]) => {
            const target = document.getElementById(id);
            if (target) {
                target.innerHTML = groups[group].length
                    ? groups[group].join("")
                    : (window.DekkoLanguage?.get?.() === "bn"
                        ? '<p class="holiday-empty">এই মাসে কোনো ছুটি নেই।</p>'
                        : '<p class="holiday-empty">No holidays this month.</p>');
            }
        });

        if (eventList) {
            eventList.innerHTML = groups.other.length
                ? groups.other.join("")
                : (window.DekkoLanguage?.get?.() === "bn"
                    ? '<p class="holiday-empty">এই মাসে কোনো বিশেষ কর্মদিবস বা অন্যান্য তথ্য নেই।</p>'
                    : '<p class="holiday-empty">No special working days or other entries this month.</p>');
        }
    }

    function renderCalendar() {
        const daysInMonth = new Date(
            selectedYear, selectedMonth + 1, 0
        ).getDate();

        const BANGLA_MONTHS = [
            "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
            "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
        ];
        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        monthTitle.textContent = (
            isBangla ? BANGLA_MONTHS[selectedMonth] : MONTHS[selectedMonth]
        ) + " " + (isBangla ? toBanglaDigits(selectedYear) : selectedYear);
        holidayPage.dataset.month = String(selectedMonth);
        buildMonthButtons();
        renderSummary(daysInMonth);
        renderGrid(daysInMonth);
        renderEvents(daysInMonth);
    }

    async function loadYearRecords() {
        const requestId = ++loadRequest;
        const year = selectedYear;
        status.textContent = window.DekkoLanguage?.get?.() === "bn"
            ? "ক্যালেন্ডারের তথ্য লোড হচ্ছে..."
            : "Loading calendar data...";

        try {
            const response = await fetch(
                SUPABASE_URL + "/rest/v1/office_calendar?select=*&event_date=gte." +
                year + "-01-01&event_date=lte." + year + "-12-31&order=event_date.asc",
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: "Bearer " + SUPABASE_KEY
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Could not load calendar data (HTTP " +
                    response.status + ").");
            }

            const records = await response.json();
            if (requestId !== loadRequest) return;

            calendarRecords = Array.isArray(records) ? records : [];
            renderCalendar();
            status.textContent = "";
        } catch (error) {
            if (requestId !== loadRequest) return;
            calendarRecords = [];
            renderCalendar();
            status.textContent = window.DekkoLanguage?.get?.() === "bn"
                ? "সংরক্ষিত ছুটির তথ্য লোড করা যায়নি। " + error.message
                : "Could not load saved holidays. " + error.message;
        }
    }

    yearSelect.addEventListener("change", () => {
        selectedYear = Number(yearSelect.value);
        loadYearRecords();
    });

    buildYearSelector();
    renderCalendar();

    const calendarButton = $("holidayCalendarButton");
    if (calendarButton) {
        calendarButton.addEventListener("click", loadYearRecords);
    }

    window.addEventListener("holidayCalendarRefresh", loadYearRecords);

    document.addEventListener("dekko:languagechange", () => {
        buildMonthButtons();
        buildYearSelector();
        renderCalendar();
    });
})();



/* HOLIDAY CALENDAR ADMIN CRUD */
(function () {
    "use strict";

    const ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";
    const $ = id => document.getElementById(id);
    const uiText = (en, bn) =>
        window.DekkoLanguage?.get?.() === "bn" ? bn : en;

    const adminPanel = $("holidayCalendarAdmin");
    const form = $("holidayCalendarForm");
    const formTitle = $("holidayCalendarFormTitle");
    const recordId = $("holidayCalendarRecordId");
    const dateInput = $("holidayCalendarEventDate");
    const typeInput = $("holidayCalendarEventType");
    const titleInput = $("holidayCalendarEventTitle");
    const descriptionInput = $("holidayCalendarEventDescription");
    const saveButton = $("holidayCalendarSaveButton");
    const cancelButton = $("holidayCalendarCancelEdit");
    const adminStatus = $("holidayCalendarAdminStatus");
    const eventList = $("holidayCalendarEventList");
    const calendarButton = $("holidayCalendarButton");
    const logoutButton = $("logoutButton");

    if (!adminPanel || !form || !eventList) return;

    window.holidayCalendarIsAdmin = false;
    adminPanel.style.display = "none";

    async function verifyAdmin() {
        if (!accessToken) return false;

        const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
            headers: {
                apikey: SUPABASE_KEY,
                Authorization: "Bearer " + accessToken
            }
        });

        if (!response.ok) return false;

        const user = await response.json();
        return user && user.id === ADMIN_UID;
    }

    function resetForm() {
        form.reset();
        recordId.value = "";
        formTitle.textContent = uiText("Manage Holiday", "ছুটি ব্যবস্থাপনা");
        saveButton.textContent = uiText("Save Holiday", "ছুটি সংরক্ষণ করুন");
        cancelButton.style.display = "none";
    }

    document.addEventListener("dekko:languagechange", () => {
        if (recordId.value) {
            formTitle.textContent = uiText("Edit Calendar Entry", "ক্যালেন্ডারের তথ্য সম্পাদনা");
            saveButton.textContent = uiText("Update Entry", "তথ্য আপডেট করুন");
        } else {
            formTitle.textContent = uiText("Manage Holiday", "ছুটি ব্যবস্থাপনা");
            saveButton.textContent = uiText("Save Holiday", "ছুটি সংরক্ষণ করুন");
        }

        if (cancelButton.style.display !== "none") {
            cancelButton.textContent = uiText("Cancel Edit", "সম্পাদনা বাতিল করুন");
        }
    });

    function showAdminStatus(message) {
        adminStatus.textContent = message;
    }

    async function refreshCalendar() {
        window.dispatchEvent(new Event("holidayCalendarRefresh"));
    }

    async function requestCalendar(url, options) {
        const response = await fetch(url, options);
        const body = await response.text();
        let data = null;

        try {
            data = body ? JSON.parse(body) : null;
        } catch (_) {
            data = null;
        }

        if (!response.ok) {
            throw new Error(
                (data && (data.message || data.error_description || data.error)) ||
                ("Request failed (HTTP " + response.status + ").")
            );
        }

        return data;
    }

    function authHeaders() {
        return {
            apikey: SUPABASE_KEY,
            Authorization: "Bearer " + accessToken,
            "Content-Type": "application/json",
            Prefer: "return=representation"
        };
    }

    async function enableAdminIfValid() {
        try {
            const validAdmin = await verifyAdmin();
            window.holidayCalendarIsAdmin = validAdmin;
            adminPanel.style.display = validAdmin ? "block" : "none";

            if (validAdmin) {
                await refreshCalendar();
            }
        } catch (error) {
            window.holidayCalendarIsAdmin = false;
            adminPanel.style.display = "none";
        }
    }

    if (calendarButton) {
        calendarButton.addEventListener("click", enableAdminIfValid);
    }

    const handleCalendarEventClick = async function (event) {
        const editButton = event.target.closest("[data-calendar-edit]");
        const deleteButton = event.target.closest("[data-calendar-delete]");

        if (!editButton && !deleteButton) return;

        try {
            if (!(await verifyAdmin())) {
                window.holidayCalendarIsAdmin = false;
                adminPanel.style.display = "none";
                showAdminStatus(uiText("Admin verification failed. Please log in again.", "অ্যাডমিন যাচাই ব্যর্থ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।"));
                return;
            }

            const id = (editButton || deleteButton).dataset[
                editButton ? "calendarEdit" : "calendarDelete"
            ];

            const response = await requestCalendar(
                SUPABASE_URL + "/rest/v1/office_calendar?select=*&id=eq." +
                encodeURIComponent(id),
                { headers: authHeaders() }
            );

            const record = Array.isArray(response) ? response[0] : response;
            if (!record) throw new Error(uiText("Calendar record was not found.", "ক্যালেন্ডারের তথ্য খুঁজে পাওয়া যায়নি।"));

            if (editButton) {
                recordId.value = String(record.id);
                dateInput.value = record.event_date;
                typeInput.value = record.event_type;
                titleInput.value = record.title || "";
                descriptionInput.value = record.description || "";
                formTitle.textContent = uiText("Edit Calendar Entry", "ক্যালেন্ডারের তথ্য সম্পাদনা");
                saveButton.textContent = uiText("Update Entry", "তথ্য আপডেট করুন");
                cancelButton.style.display = "inline-block";
                showAdminStatus(uiText("Editing selected entry.", "নির্বাচিত তথ্য সম্পাদনা করা হচ্ছে।"));
                adminPanel.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }

            if (!window.confirm(
                'Delete "' + (record.title || uiText("this calendar entry", "এই ক্যালেন্ডার এন্ট্রি")) +
                '" on ' + record.event_date + '?'
            )) return;

            await requestCalendar(
                SUPABASE_URL + "/rest/v1/office_calendar?id=eq." +
                encodeURIComponent(id),
                {
                    method: "DELETE",
                    headers: authHeaders()
                }
            );

            resetForm();
            showAdminStatus(uiText("Calendar entry deleted.", "ক্যালেন্ডারের তথ্য মুছে ফেলা হয়েছে।"));
            await refreshCalendar();
        } catch (error) {
            showAdminStatus(error.message);
        }
    };

    [
        eventList,
        $("holidayGovernmentList"),
        $("holidayOfficeList"),
        $("holidayWeeklyList")
    ].filter(Boolean).forEach(container => {
        container.addEventListener("click", handleCalendarEventClick);
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        saveButton.disabled = true;
        showAdminStatus(uiText("Verifying Admin and saving...", "অ্যাডমিন যাচাই ও তথ্য সংরক্ষণ করা হচ্ছে..."));

        try {
            if (!(await verifyAdmin())) {
                window.holidayCalendarIsAdmin = false;
                adminPanel.style.display = "none";
                throw new Error(uiText("Admin verification failed. Please log in again.", "অ্যাডমিন যাচাই ব্যর্থ হয়েছে। অনুগ্রহ করে আবার লগইন করুন।"));
            }

            const eventType = typeInput.value;
            const payload = {
                event_date: dateInput.value,
                event_type: eventType,
                title: titleInput.value.trim(),
                description: descriptionInput.value.trim() || null,
                is_working_day: eventType === "Special Working Day",
                updated_at: new Date().toISOString()
            };

            if (!payload.event_date || !payload.title) {
                throw new Error(uiText("Please enter a date and title.", "অনুগ্রহ করে তারিখ ও শিরোনাম লিখুন।"));
            }

            let url = SUPABASE_URL + "/rest/v1/office_calendar";
            let method = "POST";

            if (recordId.value) {
                url += "?id=eq." + encodeURIComponent(recordId.value);
                method = "PATCH";
            } else {
                payload.created_by = ADMIN_UID;
            }

            await requestCalendar(url, {
                method,
                headers: authHeaders(),
                body: JSON.stringify(payload)
            });

            resetForm();
            showAdminStatus(uiText("Calendar entry saved successfully.", "ক্যালেন্ডারের তথ্য সফলভাবে সংরক্ষণ করা হয়েছে।"));
            await refreshCalendar();
        } catch (error) {
            showAdminStatus(error.message);
        } finally {
            saveButton.disabled = false;
        }
    });

    cancelButton.addEventListener("click", function () {
        resetForm();
        showAdminStatus("");
    });

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            window.holidayCalendarIsAdmin = false;
            adminPanel.style.display = "none";
        });
    }
})();

/* Show today's date and month in the Dashboard Holiday Calendar icon */
(function () {
    function updateHolidayTodayDate() {
        const dateElement = document.getElementById("holidayTodayDate");
        if (!dateElement) return;

        const now = new Date();
        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        const banglaMonths = [
            "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
            "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
        ];
        dateElement.innerHTML =
            '<span class="holiday-today-day">' +
            (isBangla ? toBanglaDigits(now.getDate()) : now.getDate()) +
            '</span>' +
            '<span class="holiday-today-month">' +
            (isBangla ? banglaMonths[now.getMonth()] :
                now.toLocaleString("en-US", { month: "short" }).toUpperCase()) +
            '</span>';
    }

    updateHolidayTodayDate();
    document.addEventListener("dekko:languagechange", updateHolidayTodayDate);
    setInterval(updateHolidayTodayDate, 60000);
})();

/* Show today's date and month beside the Holiday Calendar page heading */
(function () {
    function updateHolidayPageTodayDate() {
        const day = document.getElementById("holidayPageTodayDay");
        const month = document.getElementById("holidayPageTodayMonth");
        if (!day || !month) return;

        const now = new Date();
        const isBangla = window.DekkoLanguage?.get?.() === "bn";
        const banglaMonths = [
            "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
            "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
        ];
        day.textContent = isBangla ? toBanglaDigits(now.getDate()) : now.getDate();
        month.textContent = isBangla ? banglaMonths[now.getMonth()] :
            now.toLocaleString("en-US", { month: "short" }).toUpperCase();
    }

    updateHolidayPageTodayDate();
    document.addEventListener("dekko:languagechange", updateHolidayPageTodayDate);
    setInterval(updateHolidayPageTodayDate, 60000);
})();



/* ORGANOGRAM CHAIRMAN OPTIONAL NAME + EMPLOYEE SEARCH V1 */
/* ORGANOGRAM TREE MODULE V1 */
(function () {
    "use strict";

    const ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";
    const $ = id => document.getElementById(id);

    const page = $("organogramPage");
    if (!page) return;

    const tree = $("organogramTree");
    const status = $("organogramStatus");
    const editButton = $("organogramEditButton");
    const panel = $("organogramAdminPanel");
    const form = $("organogramForm");
    const recordId = $("organogramRecordId");
    const typeInput = $("organogramNodeType");
    const employeeSelect = $("organogramEmployeeSelect");
    const employeeSearch = $("organogramEmployeeSearch");
    const employeeSuggestions = $("organogramEmployeeSuggestions");
    const nameInput = $("organogramName");
    const designationInput = $("organogramDesignation");
    const departmentInput = $("organogramDepartment");
    const departmentField = $("organogramDepartmentField");
    const parentInput = $("organogramParent");
    const sortInput = $("organogramSortOrder");
    const saveButton = $("organogramSaveButton");
    const cancelButton = $("organogramCancelButton");
    const adminStatus = $("organogramAdminStatus");
    const adminList = $("organogramAdminList");
    const chartSelect = $("organogramSelect");
    const createPanel = $("organogramCreatePanel");
    const createChartButton = $("organogramCreateButton");
    const renameChartButton = $("organogramRenameButton");
    const createChartStatus = $("organogramCreateStatus");
    const chartsEndpoint = SUPABASE_URL + "/rest/v1/organogram_charts";
    let currentOrganogramName = "Organogram-Marketing";

    const endpoint = SUPABASE_URL + "/rest/v1/organogram_nodes";
    const employeeEndpoint =
        SUPABASE_URL + "/rest/v1/employee_directory_public";

    let nodes = [];
    let directory = [];
    let isAdmin = false;
    let editing = false;

    function apiHeaders(write = false) {
        const headers = {
            apikey: SUPABASE_KEY,
            Authorization: "Bearer " + (write ? accessToken : SUPABASE_KEY)
        };
        if (write) headers["Content-Type"] = "application/json";
        return headers;
    }

    async function verifyOrganogramAdmin() {
        if (!accessToken) return false;
        try {
            const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: "Bearer " + accessToken
                }
            });
            if (!response.ok) return false;
            const user = await response.json();
            return Boolean(user && user.id === ADMIN_UID);
        } catch (error) {
            console.error("Organogram admin verification failed:", error);
            return false;
        }
    }

    function setStatus(message) {
        if (status) status.textContent = message;
    }

    function setAdminStatus(message) {
        if (adminStatus) adminStatus.textContent = message;
    }

    async function loadDirectory() {
        const response = await fetch(
            employeeEndpoint + "?select=employee_no,employee_name,employee_name_bangla,designation,department,group_department&order=employee_name.asc",
            { headers: apiHeaders(false) }
        );
        if (!response.ok) {
            throw new Error("Employee Directory load failed (" + response.status + ").");
        }
        directory = await response.json();
        fillEmployeeOptions();
        fillDepartmentOptions();
    }

    async function loadNodes() {
        const response = await fetch(
            endpoint + "?select=*&order=sort_order.asc,id.asc",
            { headers: apiHeaders(false) }
        );
        if (!response.ok) {
            throw new Error("Organogram load failed (" + response.status + ").");
        }
        const allNodes = await response.json();
        nodes = allNodes.filter(node =>
            String(node.organogram_name || "Organogram-Marketing") === currentOrganogramName
        );
        renderTree();
        renderAdminList();
        fillParentOptions();
    }

    function employeeNumber(employee) {
        return String(employee && employee.employee_no || "").trim();
    }

    function displayName(employee) {
        return getEmployeeDisplayName(employee);
    }

    function employeeLabel(employee) {
        return [
            displayName(employee),
            employee.designation || "",
            employeeNumber(employee)
        ].filter(Boolean).join(" · ");
    }

    function fillEmployeeOptions(selectedNo = "") {
        if (!employeeSelect) return;
        employeeSelect.replaceChildren(new Option("Choose an employee", ""));
        employeeSuggestions.replaceChildren();

        directory.forEach(employee => {
            const no = employeeNumber(employee);
            const label = employeeLabel(employee);
            if (!label) return;
            if (no) employeeSelect.add(new Option(label, no));
            employeeSuggestions.appendChild(new Option(label));
        });

        employeeSelect.value = selectedNo;
        const selected = directory.find(
            employee => employeeNumber(employee) === selectedNo
        );
        employeeSearch.value = selected ? employeeLabel(selected) : "";
    }

    function fillDepartmentOptions(selected = "") {
        const options = $("organogramDepartmentOptions");
        if (!departmentInput || !options) return;

        const departments = [...new Set(
            directory.map(employee => String(employee.group_department || employee.department || "").trim())
                .filter(Boolean)
        )].sort((a, b) => a.localeCompare(b));

        options.replaceChildren();
        departments.forEach(department => {
            options.appendChild(new Option(department, department));
        });
        departmentInput.value = selected;
    }

    function fillParentOptions(selected = "") {
        if (!parentInput) return;

        const type = typeInput.value;
        let allowed = [];
        let placeholder = "Choose reporting position";

        if (type === "chairman") {
            placeholder = "Top level";
        } else if (type === "executive_director") {
            allowed = nodes.filter(node => node.node_type === "chairman");
        } else if (type === "chief_marketing_officer") {
            allowed = nodes.filter(node => node.node_type === "executive_director");
        } else if (type === "department_head") {
            allowed = nodes.filter(node => ["chairman", "executive_director", "chief_marketing_officer"].includes(node.node_type));
        }

        parentInput.replaceChildren(new Option(placeholder, ""));

        allowed.forEach(node => {
            const title = String(node.name || node.designation || "Unnamed position");
            const designation = String(node.designation || "");
            parentInput.add(new Option(
                designation && title !== designation
                    ? title + " — " + designation
                    : title,
                String(node.id)
            ));
        });

        if (type !== "chairman" && allowed.length === 0) {
            parentInput.options[0].textContent =
                type === "executive_director"
                    ? "Add a Chairman position first"
                    : type === "chief_marketing_officer"
                        ? "Add an Executive Director position first"
                        : type === "department_head"
                            ? "Add a Chairman, Executive Director, or CMO position first"
                            : "No reporting position available";
        }

        parentInput.value = selected;
    }

    function updateFormForType() {
        const type = typeInput.value;
        const isHead = type === "department_head";
        departmentField.style.display = isHead ? "" : "none";
        nameInput.required = type !== "chairman";
        employeeSelect.required = false;
        departmentInput.required = isHead;
        fillParentOptions();
    }

    function makePhoto(employee) {
        const no = employeeNumber(employee);
        if (!no) {
            const placeholder = document.createElement("div");
            placeholder.className = "organogram-photo-placeholder";
            placeholder.textContent = "No Photo";
            return placeholder;
        }
        const image = document.createElement("img");
        image.className = "organogram-photo";
        image.alt = "Employee photo";
        image.loading = "lazy";
        image.src = "https://res.cloudinary.com/lnhd3otv/image/upload/" +
            encodeURIComponent(no) + ".jpg";
        image.onerror = function () {
            const placeholder = document.createElement("div");
            placeholder.className = "organogram-photo-placeholder";
            placeholder.textContent = "No Photo";
            image.replaceWith(placeholder);
        };
        return image;
    }

    function makePersonCard(name, designation, employee = null, extraClass = "") {
        const card = document.createElement("div");
        card.className = "organogram-person " + extraClass;

        if (extraClass.split(/\s+/).includes("organogram-role-chairman")) {
            const image = document.createElement("img");
            image.className = "organogram-photo";
            image.alt = "Chairman photo";
            image.loading = "lazy";
            image.src = "assets/chairman.jpg";
            image.onerror = function () {
                const placeholder = document.createElement("div");
                placeholder.className = "organogram-photo-placeholder";
                placeholder.textContent = "No Photo";
                image.replaceWith(placeholder);
            };
            card.appendChild(image);
        } else if (employee) {
            card.appendChild(makePhoto(employee));
        }

        const info = document.createElement("div");
        info.className = "organogram-person-info";

        if (name && String(name).trim()) {
            const nameEl = document.createElement("strong");
            nameEl.textContent = name;
            info.appendChild(nameEl);
        }

        const designationEl = document.createElement("span");
        designationEl.textContent = designation || "";
        info.appendChild(designationEl);

        if (employee && employee.employee_no) {
            const idEl = document.createElement("small");
            idEl.textContent = "ID: " + employee.employee_no;
            info.appendChild(idEl);
        }

        card.appendChild(info);
        return card;
    }

function renderTree() {
        tree.replaceChildren();

        if (!nodes.length) {
            const empty = document.createElement("div");
            empty.className = "organogram-empty-state";
            empty.textContent = isAdmin
                ? "No positions saved yet. Select Edit Organogram to add the Chairman first."
                : "The organization chart has not been configured yet.";
            tree.appendChild(empty);
            setStatus("No organization positions have been saved yet.");
            return;
        }

        const childrenByParent = new Map();
        nodes.forEach(node => {
            const key = node.parent_id == null ? "root" : String(node.parent_id);
            if (!childrenByParent.has(key)) childrenByParent.set(key, []);
            childrenByParent.get(key).push(node);
        });

        const seen = new Set();

        function renderNode(node, depth) {
            if (seen.has(String(node.id))) return document.createElement("div");
            seen.add(String(node.id));

            const wrapper = document.createElement("div");
            wrapper.className = "organogram-branch depth-" + Math.min(depth, 3);

            let linkedEmployee = directory.find(
                employee => employeeNumber(employee) === String(node.employee_no || "")
            ) || null;

            wrapper.appendChild(makePersonCard(
                node.name,
                node.designation,
                linkedEmployee,
                "organogram-role-" + node.node_type
            ));

            const childNodes = childrenByParent.get(String(node.id)) || [];
            if (childNodes.length) {
                const childGroup = document.createElement("div");
                childGroup.className = "organogram-children";
                childNodes.forEach(child => {
                    const childWrapper = renderNode(child, depth + 1);
                    childGroup.appendChild(childWrapper);

                    if (child.node_type === "department_head") {
                        const department = String(child.department || "").trim();
                        const headNo = String(child.employee_no || "").trim();
                        const staff = directory.filter(employee =>
                            String(employee.group_department || employee.department || "").trim().toLowerCase() === department.toLowerCase() &&
                            employeeNumber(employee) !== headNo
                        );

                        staff.sort((a, b) => {
                            const rankA = DESIGNATION_RANK.has(
                                normalizeDesignation(a.designation)
                            ) ? DESIGNATION_RANK.get(
                                normalizeDesignation(a.designation)
                            ) : DESIGNATION_ORDER.length;

                            const rankB = DESIGNATION_RANK.has(
                                normalizeDesignation(b.designation)
                            ) ? DESIGNATION_RANK.get(
                                normalizeDesignation(b.designation)
                            ) : DESIGNATION_ORDER.length;

                            return rankA - rankB ||
                                String(a.employee_name || "").localeCompare(
                                    String(b.employee_name || "")
                                );
                        });

                        if (staff.length) {
                            const staffGroup = document.createElement("div");
                            staffGroup.className = "organogram-staff";
                            const staffTitle = document.createElement("h4");
                            staffTitle.textContent = (department || "বিভাগ") +
                                " — Team (" + staff.length + ")";
                            staffGroup.appendChild(staffTitle);

                            const staffGrid = document.createElement("div");
                            staffGrid.className = "organogram-staff-grid";
                            staff.forEach(employee => {
                                staffGrid.appendChild(makePersonCard(
                                    displayName(employee),
                                    employee.designation || "",
                                    employee,
                                    "organogram-role-employee"
                                ));
                            });
                            staffGroup.appendChild(staffGrid);
                            childWrapper.appendChild(staffGroup);
                        }
                    }
                });
                wrapper.appendChild(childGroup);
            }
            return wrapper;
        }

        const roots = childrenByParent.get("root") || [];
        roots.forEach(node => tree.appendChild(renderNode(node, 0)));

        function drawDepartmentHeadConnectors() {
            const svgNS = "http://www.w3.org/2000/svg";

            tree.querySelectorAll(".organogram-children").forEach((group, groupIndex) => {
                group.querySelector(":scope > .organogram-dept-head-connectors")?.remove();

                const heads = Array.from(group.querySelectorAll(":scope > .organogram-branch"))
                    .map(branch => ({
                        branch,
                        card: branch.querySelector(
                            ":scope > .organogram-person.organogram-role-department_head"
                        )
                    }))
                    .filter(item => item.card);

                if (heads.length < 2) return;

                const parentCard = group.parentElement?.querySelector(
                    ":scope > .organogram-person"
                );
                if (!parentCard) return;

                const groupRect = group.getBoundingClientRect();
                const parentRect = parentCard.getBoundingClientRect();
                const width = Math.max(group.clientWidth, group.scrollWidth, 1);
                const height = Math.max(group.clientHeight, group.scrollHeight, 1);

                const svg = document.createElementNS(svgNS, "svg");
                svg.setAttribute("class", "organogram-dept-head-connectors");
                svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
                svg.setAttribute("width", width);
                svg.setAttribute("height", height);

                Object.assign(svg.style, {
                    position: "absolute",
                    left: "0",
                    top: "0",
                    width: `${width}px`,
                    height: `${height}px`,
                    overflow: "visible",
                    pointerEvents: "none",
                    zIndex: "0"
                });

                const defs = document.createElementNS(svgNS, "defs");
                const marker = document.createElementNS(svgNS, "marker");
                const markerId = `dept-head-parent-arrow-${groupIndex}`;

                marker.setAttribute("id", markerId);
                marker.setAttribute("markerWidth", "5");
                marker.setAttribute("markerHeight", "5");
                marker.setAttribute("refX", "5");
                marker.setAttribute("refY", "2.5");
                marker.setAttribute("orient", "auto");

                const arrow = document.createElementNS(svgNS, "path");
                arrow.setAttribute("d", "M0,0 L5,2.5 L0,5 Z");
                arrow.setAttribute("fill", "#e6007e");
                marker.appendChild(arrow);
                defs.appendChild(marker);
                svg.appendChild(defs);

                const parentX = parentRect.left - groupRect.left + parentRect.width / 2;
                const railX = Math.min(
                    ...heads.map(item => {
                        const staffGrid = item.branch.querySelector(
                            ":scope > .organogram-staff .organogram-staff-grid"
                        );
                        const left = staffGrid
                            ? staffGrid.getBoundingClientRect().left
                            : item.card.getBoundingClientRect().left;
                        return left - groupRect.left;
                    })
                ) - 24;

                const targets = heads.slice(1).map(item => {
                    const rect = item.card.getBoundingClientRect();
                    return {
                        x: rect.left - groupRect.left - 5,
                        y: rect.top - groupRect.top + rect.height / 2
                    };
                });

                if (targets.length) {
                    const trunk = document.createElementNS(svgNS, "path");
                    const lowestY = Math.max(...targets.map(target => target.y));

                    trunk.setAttribute(
                        "d",
                        `M ${parentX} 0 V 9 H ${railX} V ${lowestY}`
                    );
                    trunk.setAttribute("fill", "none");
                    trunk.setAttribute("stroke", "#e6007e");
                    trunk.setAttribute("stroke-width", "1");
                    trunk.setAttribute("stroke-linejoin", "round");
                    svg.appendChild(trunk);

                    targets.forEach(target => {
                        const branch = document.createElementNS(svgNS, "path");
                        branch.setAttribute(
                            "d",
                            `M ${railX} ${target.y} H ${target.x}`
                        );
                        branch.setAttribute("fill", "none");
                        branch.setAttribute("stroke", "#e6007e");
                        branch.setAttribute("stroke-width", "1");
                        branch.setAttribute("marker-end", `url(#${markerId})`);
                        svg.appendChild(branch);
                    });
                }

                group.style.position = "relative";
                group.insertBefore(svg, group.firstChild);
                heads.forEach(item => { item.branch.style.zIndex = "1"; });
            });
        }

        tree._drawDepartmentHeadConnectors = drawDepartmentHeadConnectors;

        if (!tree.dataset.deptHeadArrowResizeBound) {
            tree.dataset.deptHeadArrowResizeBound = "true";
            window.addEventListener("resize", () => {
                requestAnimationFrame(() => tree._drawDepartmentHeadConnectors?.());
            }, { passive: true });
        }

        requestAnimationFrame(drawDepartmentHeadConnectors);
        if (document.fonts?.ready) {
            document.fonts.ready.then(drawDepartmentHeadConnectors);
        }

        if (!roots.length) {
            setStatus("No top-level position found. Check the saved reporting relationships.");
        } else {
            setStatus("");
        }
    }

    function renderAdminList() {
        if (!adminList) return;
        adminList.replaceChildren();

        if (!isAdmin) return;

        nodes.forEach(node => {
            const row = document.createElement("div");
            row.className = "organogram-admin-row";

            const info = document.createElement("span");
            info.textContent = node.name + " — " + node.designation +
                (node.department ? " (" + node.department + ")" : "");
            row.appendChild(info);

            const edit = document.createElement("button");
            edit.type = "button";
            edit.className = "organogram-cancel";
            edit.textContent = "Edit";
            edit.addEventListener("click", () => startEdit(node));
            row.appendChild(edit);

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "organogram-delete";
            remove.textContent = "Delete";
            remove.addEventListener("click", () => deleteNode(node));
            row.appendChild(remove);

            adminList.appendChild(row);
        });
    }

    function resetForm() {
        form.reset();
        recordId.value = "";
        editing = false;
        saveButton.textContent = "Save Position";
        typeInput.disabled = false;
        fillEmployeeOptions();
        fillDepartmentOptions();
        updateFormForType();
        setAdminStatus("");
    }

    function startEdit(node) {
        panel.style.display = "block";
        form.reset();
        recordId.value = String(node.id);
        typeInput.value = node.node_type;
        typeInput.disabled = false;
        nameInput.value = node.name || "";
        designationInput.value = node.designation || "";
        sortInput.value = String(node.sort_order || 0);
        updateFormForType();
        employeeSelect.value = String(node.employee_no || "");
        const linkedEmployee = directory.find(
            employee => employeeNumber(employee) === String(node.employee_no || "")
        );
        employeeSearch.value = linkedEmployee ? employeeLabel(linkedEmployee) : "";
        departmentInput.value = String(node.department || "");
        fillParentOptions(String(node.parent_id || ""));
        editing = true;
        saveButton.textContent = "Update Position";
        setAdminStatus("Editing " + node.name);
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    async function deleteNode(node) {
        if (!isAdmin || !accessToken) return;
        if (nodes.some(item => String(item.parent_id) === String(node.id))) {
            setAdminStatus("Delete child positions first, then delete this position.");
            return;
        }
        if (!window.confirm("Delete " + node.name + " from the Organogram?")) return;

        try {
            const response = await fetch(endpoint + "?id=eq." + encodeURIComponent(node.id), {
                method: "DELETE",
                headers: apiHeaders(true)
            });
            if (!response.ok) throw new Error(await response.text());
            setAdminStatus("Position deleted.");
            await loadNodes();
        } catch (error) {
            console.error(error);
            setAdminStatus("Delete failed. Check Admin access and Supabase RLS.");
        }
    }

    employeeSelect.addEventListener("change", function () {
        const employee = directory.find(
            item => employeeNumber(item) === employeeSelect.value
        );
        if (!employee) return;

        nameInput.value = displayName(employee);
        designationInput.value = employee.designation || "";
        if (typeInput.value === "department_head") {
            departmentInput.value = String(employee.group_department || employee.department || "").trim();
        }
    });

    function syncEmployeeSearchSelection() {
        const query = employeeSearch.value.trim().toLocaleLowerCase();

        if (!query) {
            employeeSelect.value = "";
            return;
        }

        const match = directory.find(employee => {
            const name = displayName(employee).toLocaleLowerCase();
            const label = employeeLabel(employee).toLocaleLowerCase();
            const no = employeeNumber(employee).toLocaleLowerCase();

            return name === query || label === query || no === query;
        });

        employeeSelect.value = match ? employeeNumber(match) : "";

        if (match && employeeNumber(match)) {
            employeeSelect.dispatchEvent(new Event("change"));
        }
    }

    employeeSearch.addEventListener("input", syncEmployeeSearchSelection);
    employeeSearch.addEventListener("change", syncEmployeeSearchSelection);

    typeInput.addEventListener("change", function () {
        updateFormForType();
    });

    editButton.addEventListener("click", function () {
        if (!isAdmin) return;
        panel.style.display = panel.style.display === "none" ? "block" : "none";
        if (panel.style.display === "block") resetForm();
    });

    cancelButton.addEventListener("click", function () {
        resetForm();
        panel.style.display = "none";
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (!isAdmin || !accessToken) {
            setAdminStatus("Admin login required.");
            return;
        }

        const type = typeInput.value;
        const selectedEmployee = directory.find(
            employee => employeeNumber(employee) === employeeSelect.value
        ) || null;

        if (type === "department_head" && !selectedEmployee) {
            setAdminStatus("Choose the Department Head from Employee Directory.");
            return;
        }
        if (type !== "chairman" && !parentInput.value) {
            setAdminStatus("Choose the required reporting position.");
            return;
        }
        if (type === "department_head" && !departmentInput.value) {
            setAdminStatus("Choose the Department.");
            return;
        }

        const payload = {
            organogram_name: currentOrganogramName,
            name: nameInput.value.trim(),
            designation: designationInput.value.trim(),
            department: type === "department_head" ? departmentInput.value : null,
            employee_no: selectedEmployee ? employeeNumber(selectedEmployee) : null,
            node_type: type,
            parent_id: parentInput.value ? Number(parentInput.value) : null,
            sort_order: Math.max(0, Number(sortInput.value) || 0),
            updated_at: new Date().toISOString()
        };

        if (type !== "chairman" && !payload.name) {
            setAdminStatus("Name is required.");
            return;
        }

        if (type === "chairman") payload.parent_id = null;

        try {
            const isUpdate = Boolean(recordId.value);
            const url = isUpdate
                ? endpoint + "?id=eq." + encodeURIComponent(recordId.value)
                : endpoint;
            const response = await fetch(url, {
                method: isUpdate ? "PATCH" : "POST",
                headers: {
                    ...apiHeaders(true),
                    Prefer: "return=representation"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            setAdminStatus(isUpdate ? "Position updated." : "Position saved.");
            resetForm();
            await loadNodes();
        } catch (error) {
            console.error("Organogram save failed:", error);
            const detail = String(error && error.message || error || "Unknown error");
            setAdminStatus("Save failed: " + detail);
        }
    });

    async function loadOrganogramCharts(preferredName) {
        const response = await fetch(
            chartsEndpoint + "?select=name&order=name.asc",
            { headers: apiHeaders(false) }
        );
        if (!response.ok) {
            throw new Error("Organogram list load failed (" + response.status + ").");
        }

        const rows = await response.json();
        const names = [...new Set(
            rows.map(row => String(row.name || "").trim()).filter(Boolean)
        )];
        if (!names.includes("Organogram-Marketing")) {
            names.unshift("Organogram-Marketing");
        }

        chartSelect.replaceChildren();
        names.forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            chartSelect.appendChild(option);
        });

        currentOrganogramName = names.includes(preferredName)
            ? preferredName
            : "Organogram-Marketing";
        chartSelect.value = currentOrganogramName;
    }

    createChartButton.addEventListener("click", async function () {
        if (!isAdmin) return;

        const enteredName = window.prompt(
            "Enter Organogram Name (e.g. Organogram-Factory):"
        );
        if (enteredName === null) return;
        const name = String(enteredName || "").trim();
        if (!name) {
            createChartStatus.textContent = "Please enter an Organogram Name.";
            return;
        }

        createChartButton.disabled = true;
        createChartStatus.textContent = "Creating organogram...";
        try {
            const response = await fetch(chartsEndpoint, {
                method: "POST",
                headers: {
                    ...apiHeaders(true),
                    Prefer: "return=representation"
                },
                body: JSON.stringify({ name })
            });
            if (!response.ok) {
                const detail = await response.text();
                throw new Error("Create failed (" + response.status + "): " + detail);
            }

            await loadOrganogramCharts(name);
            panel.style.display = "none";
            resetForm();
            await loadNodes();
            renderAdminList();
            createChartStatus.textContent = "Created: " + name;
            setStatus("Loaded " + name + ".");
        } catch (error) {
            console.error("Organogram creation failed:", error);
            createChartStatus.textContent = String(error.message || error);
        } finally {
            createChartButton.disabled = false;
        }
    });


    renameChartButton.addEventListener("click", async function () {
        if (!isAdmin) return;

        const oldName = currentOrganogramName;
        const enteredName = window.prompt(
            "Enter the new name for " + oldName + ":",
            oldName
        );
        if (enteredName === null) return;

        const newName = String(enteredName).trim();
        if (!newName) {
            createChartStatus.textContent = "Organogram name cannot be empty.";
            return;
        }
        if (newName === oldName) {
            createChartStatus.textContent = "The name has not changed.";
            return;
        }

        renameChartButton.disabled = true;
        createChartStatus.textContent = "Renaming organogram...";
        try {
            const checkResponse = await fetch(
                chartsEndpoint + "?select=name&name=eq." +
                encodeURIComponent(newName),
                { headers: apiHeaders(false) }
            );
            if (!checkResponse.ok) {
                throw new Error("Could not check the new name (" +
                    checkResponse.status + ").");
            }
            const matches = await checkResponse.json();
            if (matches.some(row => row.name !== oldName)) {
                throw new Error("An Organogram with that name already exists.");
            }

            const chartResponse = await fetch(
                chartsEndpoint + "?name=eq." + encodeURIComponent(oldName),
                {
                    method: "PATCH",
                    headers: {
                        ...apiHeaders(true),
                        Prefer: "return=representation"
                    },
                    body: JSON.stringify({ name: newName })
                }
            );
            if (!chartResponse.ok) {
                throw new Error("Chart rename failed (" +
                    chartResponse.status + "): " +
                    await chartResponse.text());
            }

            const nodesResponse = await fetch(
                endpoint + "?organogram_name=eq." +
                encodeURIComponent(oldName),
                {
                    method: "PATCH",
                    headers: {
                        ...apiHeaders(true),
                        Prefer: "return=minimal"
                    },
                    body: JSON.stringify({ organogram_name: newName })
                }
            );
            if (!nodesResponse.ok) {
                throw new Error(
                    "Chart name changed, but position records could not be renamed. " +
                    "Please report this message. Details: " +
                    await nodesResponse.text()
                );
            }

            currentOrganogramName = newName;
            await loadOrganogramCharts(newName);
            await loadNodes();
            renderAdminList();
            createChartStatus.textContent = "Renamed to: " + newName;
            setStatus("Loaded " + newName + ".");
        } catch (error) {
            console.error("Organogram rename failed:", error);
            createChartStatus.textContent = String(error.message || error);
            try {
                await loadOrganogramCharts(currentOrganogramName);
                await loadNodes();
            } catch (refreshError) {
                console.error("Organogram refresh failed:", refreshError);
            }
        } finally {
            renameChartButton.disabled = false;
        }
    });

    async function openOrganogram() {
        setStatus("Loading organization structure...");
        try {
            isAdmin = await verifyOrganogramAdmin();
            createPanel.style.display = isAdmin ? "flex" : "none";
            await loadOrganogramCharts(currentOrganogramName);
            editButton.style.display = isAdmin ? "inline-flex" : "none";
            panel.style.display = "none";
            await loadDirectory();
            await loadNodes();
            renderAdminList();
        } catch (error) {
            console.error("Organogram load error:", error);
            tree.replaceChildren();
            setStatus("Could not load Organogram: " + error.message);
        }
    }

    chartSelect.addEventListener("change", async function () {
        currentOrganogramName = chartSelect.value || "Organogram-Marketing";
        panel.style.display = "none";
        resetForm();
        setStatus("Loading " + currentOrganogramName + "...");
        try {
            await loadNodes();
        } catch (error) {
            console.error("Organogram switch failed:", error);
            setStatus("Could not load Organogram: " + error.message);
        }
    });

    // ORGANOGRAM: PINCH TO ZOOM
    let organogramPinchStartDistance = 0;
    let organogramPinchStartZoom = 1;
    function setOrganogramZoom(value) {
        const zoom = Math.max(0.5, Math.min(2.5, value));
        tree.style.zoom = String(zoom);
        $("organogramZoomReset").textContent =
            Math.round(zoom * 100) + "%";
    }

    $("organogramZoomIn").addEventListener("click", function () {
        setOrganogramZoom((parseFloat(tree.style.zoom) || 1) + 0.05);
    });

    $("organogramZoomOut").addEventListener("click", function () {
        setOrganogramZoom((parseFloat(tree.style.zoom) || 1) - 0.05);
    });

    $("organogramZoomReset").addEventListener("click", function () {
        setOrganogramZoom(1);
        tree.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    });


    function organogramTouchDistance(touches) {
        const dx = touches[0].clientX - touches[1].clientX;
        const dy = touches[0].clientY - touches[1].clientY;
        return Math.hypot(dx, dy);
    }

    tree.addEventListener("touchstart", function (event) {
        if (event.touches.length === 2) {
            event.preventDefault();
            organogramPinchStartDistance =
                organogramTouchDistance(event.touches);
            organogramPinchStartZoom =
                parseFloat(tree.style.zoom) || 1;
        }
    }, { passive: false });

    tree.addEventListener("touchmove", function (event) {
        if (event.touches.length !== 2 ||
            !organogramPinchStartDistance) return;

        event.preventDefault();

        const currentDistance = organogramTouchDistance(event.touches);
        const nextZoom = organogramPinchStartZoom *
            (currentDistance / organogramPinchStartDistance);

        setOrganogramZoom(nextZoom);
    }, { passive: false });

    tree.addEventListener("touchend", function (event) {
        if (event.touches.length < 2) {
            organogramPinchStartDistance = 0;
        }
    }, { passive: false });

    $("organogramButton").addEventListener("click", openOrganogram);

    $("organogramBackButton").addEventListener("click", function () {
        panel.style.display = "none";
    });

    updateFormForType();
})();



/* MAIN ADMIN USER MANAGEMENT */
(function setupMainAdminUserManagement() {
    const $ = id => document.getElementById(id);
    const page = $("userManagementPage");
    const dashboardButton = $("userManagementButton");
    if (!page || !dashboardButton) return;

    const list = $("userManagementList");
    const listStatus = $("userManagementListStatus");
    const createForm = $("userManagementCreateForm");
    const createStatus = $("userManagementCreateStatus");
    const editSection = $("managedUserEditSection");
    const editStatus = $("userManagementEditStatus");

    let users = [];
    let userEmployeeDirectory = [];

    async function mainAdminVerified() {
        if (!accessToken) return false;
        try {
            const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
                headers: {
                    apikey: SUPABASE_KEY,
                    Authorization: `Bearer ${accessToken}`
                }
            });
            if (!response.ok) return false;
            const user = await response.json();
            return user.id === EMPLOYEE_ADMIN_UID;
        } catch (error) {
            console.error("Main Admin verification failed:", error);
            return false;
        }
    }

    async function callFunction(name, payload) {
        if (!(await mainAdminVerified())) {
            throw new Error("Main Admin access required. Please log in again.");
        }

        const response = await fetch(`${SUPABASE_URL}/functions/v1/${name}`, {
            method: "POST",
            headers: {
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        let data = {};
        try {
            data = await response.json();
        } catch (_) {}

        if (!response.ok || data.success === false) {
            const diagnostic = data.diagnostic
                ? JSON.stringify(data.diagnostic)
                : "";
            throw new Error(
                [data.error || data.msg || `Request failed (${response.status}).`, diagnostic]
                    .filter(Boolean)
                    .join(" | ")
            );
        }
        return data;
    }

    function permissionValues(prefix) {
        return {
            salary_access: $(prefix + "SalaryAccess").checked,
            holiday_access: $(prefix + "HolidayAccess").checked,
            organogram_access: $(prefix + "OrganogramAccess").checked,
            create_employee_access: $(prefix + "CreateEmployeeAccess").checked
        };
    }

    function addText(parent, tag, value, className) {
        const element = document.createElement(tag);
        element.textContent = value;
        if (className) element.className = className;
        parent.appendChild(element);
        return element;
    }

    let activeUserFilter = "all";

    function updateUserManagementStats() {
        const total = users.length;
        const active = users.filter(user => user.is_active === true).length;
        const inactive = total - active;
        const admins = users.filter(user =>
            user.is_main_admin === true || user.role === "admin"
        ).length;

        $("userManagementTotalCount").textContent = total;
        $("userManagementActiveCount").textContent = active;
        $("userManagementInactiveCount").textContent = inactive;
        $("userManagementAdminCount").textContent = admins;
    }

    function findUserEmployee(user) {
        const email = String(user.email || "").trim().toLowerCase();
        if (!email) return null;

        return userEmployeeDirectory.find(employee =>
            String(employee.email_official || "").trim().toLowerCase() === email
        ) || null;
    }

    function renderUsers() {
        list.replaceChildren();
        updateUserManagementStats();

        const search = ($("userManagementSearch")?.value || "").trim().toLowerCase();
        const roleFilter = $("userManagementRoleFilter")?.value || "all";

        const filteredUsers = users.filter(user => {
            const matchesSearch = (user.email || "").toLowerCase().includes(search);
            const matchesRole = roleFilter === "all" ||
                (user.is_main_admin ? "admin" : user.role) === roleFilter;
            const matchesStatus = activeUserFilter === "all" ||
                (activeUserFilter === "active" && user.is_active === true) ||
                (activeUserFilter === "inactive" && user.is_active !== true);

            return matchesSearch && matchesRole && matchesStatus;
        });

        if (!filteredUsers.length) {
            addText(list, "p", users.length
                ? "No users match your search or filters."
                : "No managed users found.");
            return;
        }

        filteredUsers.forEach(user => {
            const employee = findUserEmployee(user);
            const row = document.createElement("div");
            row.className = "managed-user-row";

            // Employee photo, email and employee number
            const accountCell = document.createElement("div");
            accountCell.className = "managed-user-account";

            const photo = document.createElement("div");
            photo.className = "managed-user-photo";
            if (employee) {
                photo.innerHTML = getPhoto(employee);
            } else {
                const initials = String(user.email || "?")
                    .split("@")[0]
                    .split(/[._-]/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map(part => part.charAt(0).toUpperCase())
                    .join("") || "?";
                addText(photo, "span", initials);
            }

            const identity = document.createElement("div");
            identity.className = "managed-user-identity";
            addText(identity, "strong", user.email || "No email");
            addText(
                identity,
                "small",
                employee?.employee_no
                    ? `EMP ID: ${employee.employee_no}`
                    : "EMP ID: N/A",
                "managed-user-employee-id"
            );

            accountCell.append(photo, identity);
            row.appendChild(accountCell);

            // Role and account status
            const roleCell = document.createElement("div");
            roleCell.className = "managed-user-role-status";

            const roleName = user.is_main_admin ? "Admin" :
                String(user.role || "Viewer");
            addText(roleCell, "span", roleName, "managed-user-badge role-badge");
            addText(
                roleCell,
                "span",
                user.is_active ? "Active" : "Inactive",
                `managed-user-badge ${user.is_active ? "active-badge" : "inactive-badge"}`
            );
            row.appendChild(roleCell);

            // Module permission badges
            const permissionCell = document.createElement("div");
            permissionCell.className = "managed-user-permissions";

            const permissions = [
                ["Salary", user.permissions?.salary_access === true],
                ["Holiday", user.permissions?.holiday_access === true],
                ["Organogram", user.permissions?.organogram_access === true],
                ["Create Employee",
                    user.is_main_admin || user.permissions?.create_employee_access === true]
            ];

            permissions.forEach(([label, enabled]) => {
                addText(
                    permissionCell,
                    "span",
                    label,
                    `managed-user-permission ${enabled ? "permission-on" : "permission-off"}`
                );
            });

            row.appendChild(permissionCell);

            // Existing actions
            const actionsCell = document.createElement("div");
            actionsCell.className = "managed-user-actions";

            if (!user.is_main_admin) {
                const editButton = document.createElement("button");
                editButton.type = "button";
                editButton.textContent = "Edit";
                editButton.addEventListener("click", () => openEdit(user));
                actionsCell.appendChild(editButton);

                const statusButton = document.createElement("button");
                statusButton.type = "button";
                statusButton.textContent = user.is_active ? "Disable" : "Enable";
                statusButton.className = user.is_active
                    ? "managed-user-disable-button"
                    : "managed-user-enable-button";
                statusButton.addEventListener("click", () => changeUserStatus(user));
                actionsCell.appendChild(statusButton);
            } else {
                addText(actionsCell, "small", "Protected", "managed-user-protected-button");
            }

            row.appendChild(actionsCell);
            list.appendChild(row);
        });
    }

    $("userManagementSearch")?.addEventListener("input", renderUsers);
    $("userManagementRoleFilter")?.addEventListener("change", renderUsers);

    document.querySelectorAll("[data-user-filter]").forEach(button => {
        button.addEventListener("click", () => {
            activeUserFilter = button.dataset.userFilter || "all";

            document.querySelectorAll("[data-user-filter]").forEach(item => {
                item.classList.toggle("active", item === button);
            });

            renderUsers();
        });
    });


    $("managedUserAutoPassword")?.addEventListener("click", () => {
        const passwordInput = $("managedUserPassword");
        if (!passwordInput || !window.crypto?.getRandomValues) {
            createStatus.textContent = "Secure password generation is unavailable in this browser.";
            return;
        }

        const groups = [
            "ABCDEFGHJKLMNPQRSTUVWXYZ",
            "abcdefghijkmnopqrstuvwxyz",
            "23456789",
            "!@#$%*+-_"
        ];
        const allChars = groups.join("");
        const random = new Uint32Array(16);
        window.crypto.getRandomValues(random);

        const chars = groups.map((group, index) =>
            group[random[index] % group.length]
        );

        for (let i = groups.length; i < 16; i++) {
            chars.push(allChars[random[i] % allChars.length]);
        }

        for (let i = chars.length - 1; i > 0; i--) {
            const j = random[i] % (i + 1);
            [chars[i], chars[j]] = [chars[j], chars[i]];
        }

        passwordInput.value = chars.join("");
        passwordInput.type = "text";
        passwordInput.focus();
        createStatus.textContent = "Secure temporary password generated. Copy it and share it safely.";
    });

    $("managedUserPassword")?.addEventListener("blur", event => {
        event.target.type = "password";
    });

    async function loadUsers() {
        listStatus.textContent = "Loading users...";
        list.replaceChildren();

        try {
            const data = await callFunction("admin-manage-user", { action: "list" });
            users = Array.isArray(data.users) ? data.users : [];

            userEmployeeDirectory = [];
            const employeeViews = [
                "employee_directory_public",
                "employee_directory_factory_public"
            ];

            const employeeResults = await Promise.all(employeeViews.map(async view => {
                try {
                    const params = new URLSearchParams({
                        select: "employee_no,employee_name,email_official,photo_path",
                        limit: "1000"
                    });
                    const response = await fetch(
                        `${SUPABASE_URL}/rest/v1/${view}?${params.toString()}`,
                        {
                            headers: {
                                apikey: SUPABASE_KEY,
                                Authorization: `Bearer ${SUPABASE_KEY}`
                            }
                        }
                    );
                    if (!response.ok) return [];
                    const records = await response.json();
                    return Array.isArray(records) ? records : [];
                } catch (error) {
                    console.warn("Employee directory lookup failed:", view, error);
                    return [];
                }
            }));

            userEmployeeDirectory = employeeResults.flat();
            renderUsers();
            listStatus.textContent = `${users.length} user account(s) found.`;
        } catch (error) {
            listStatus.textContent = error.message;
        }
    }

    function openEdit(user) {
        if (user.is_main_admin) return;

        $("managedUserEditId").value = user.id;
        $("managedUserEditEmail").textContent = user.email;
        $("managedUserEditRole").value = user.role;
        $("editUserSalaryAccess").checked = user.permissions?.salary_access === true;
        $("editUserHolidayAccess").checked = user.permissions?.holiday_access === true;
        $("editUserOrganogramAccess").checked = user.permissions?.organogram_access === true;
        $("editUserCreateEmployeeAccess").checked = user.permissions?.create_employee_access === true;
        editStatus.textContent = "";
        editSection.hidden = false;
        editSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    async function changeUserStatus(user) {
        const action = user.is_active ? "disable" : "enable";
        if (!window.confirm(`${action} this user account?`)) return;

        listStatus.textContent = "Updating user status...";
        try {
            await callFunction("admin-manage-user", {
                action: "update",
                user_id: user.id,
                is_active: !user.is_active
            });
            listStatus.textContent = "User status updated successfully.";
            await loadUsers();
        } catch (error) {
            listStatus.textContent = error.message;
        }
    }

    dashboardButton.addEventListener("click", async () => {
        if (!(await mainAdminVerified())) {
            alert("Main Admin access required.");
            return;
        }

        if (typeof hideFeaturePages === "function") {
            // Other feature pages are closed by their normal navigation.
        }

        document.querySelectorAll(".create-employee-feature-page").forEach(item => {
            item.style.display = "none";
        });
        $("createEmployeeMenuPage").style.display = "none";
        $("emailSignaturePage")?.style.setProperty("display", "none");
        $("employeePabxListPage")?.style.setProperty("display", "none");
        adminPage.style.display = "none";
        listPage.style.display = "none";
        page.style.display = "block";
        editSection.hidden = true;
        window.scrollTo(0, 0);
        await loadUsers();
    });

    $("userManagementBackButton").addEventListener("click", () => {
        page.style.display = "none";
        listPage.style.display = "block";
        window.scrollTo(0, 0);
    });

    createForm.addEventListener("submit", async event => {
        event.preventDefault();
        createStatus.textContent = "Creating user...";

        const button = $("createManagedUserButton");
        button.disabled = true;

        try {
            await callFunction("admin-create-user", {
                email: $("managedUserEmail").value.trim(),
                password: $("managedUserPassword").value,
                role: $("managedUserRole").value,
                permissions: permissionValues("newUser")
            });

            createForm.reset();
            $("newUserOrganogramAccess").checked = true;
            $("newUserCreateEmployeeAccess").checked = false;
            createStatus.textContent = "User created successfully.";
            await loadUsers();
        } catch (error) {
            createStatus.textContent = error.message;
        } finally {
            button.disabled = false;
        }
    });

    $("saveManagedUserButton").addEventListener("click", async () => {
        const userId = $("managedUserEditId").value;
        if (!userId) return;

        editStatus.textContent = "Saving changes...";
        const button = $("saveManagedUserButton");
        button.disabled = true;

        try {
            await callFunction("admin-manage-user", {
                action: "update",
                user_id: userId,
                role: $("managedUserEditRole").value,
                permissions: permissionValues("editUser")
            });

            editStatus.textContent = "User updated successfully.";
            editSection.hidden = true;
            await loadUsers();
        } catch (error) {
            editStatus.textContent = error.message;
        } finally {
            button.disabled = false;
        }
    });

    $("cancelManagedUserEditButton").addEventListener("click", () => {
        editSection.hidden = true;
        editStatus.textContent = "";
    });
})();


/* =========================
   EMPLOYEE ID CARD
========================= */
(function setupEmployeeIdCards() {
    const page = document.getElementById("employeeIdCardPage");
    if (!page) return;

    const search = document.getElementById("employeeIdCardSearch");
    const suggestions = document.getElementById("employeeIdCardSuggestions");
    const select = document.getElementById("employeeIdCardEmployee");
    const status = document.getElementById("employeeIdCardStatus");
    const preview = document.getElementById("employeeIdCardPreview");
    const printButton = document.getElementById("employeeIdCardPrintButton");
    const sourceButtons = page.querySelectorAll("[data-id-source]");

    let source = "headoffice";
    let records = [];
    let selectedEmployee = null;
    let requestVersion = 0;

    const escapeText = value => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

    function setStatus(message) {
        status.textContent = message;
    }

    function hidePreview() {
        preview.hidden = true;
        printButton.disabled = true;
        selectedEmployee = null;
    }

    async function loadEmployees(nextSource) {
        if (!(await verifyEmployeeAdminAccess()) || !accessToken) {
            setStatus("Main Admin access is required.");
            return;
        }

        source = nextSource;
        sourceButtons.forEach(button => {
            button.classList.toggle("active", button.dataset.idSource === source);
        });

        hidePreview();
        search.value = "";
        suggestions.innerHTML = "";
        suggestions.hidden = true;
        search.setAttribute("aria-expanded", "false");
        select.innerHTML = '<option value="">Select an employee</option>';
        setStatus("Loading employees...");

        const view = source === "factory"
            ? "employee_directory_factory_public"
            : "employee_directory_public";

        try {
            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/${view}?select=employee_no,employee_name,employee_name_bangla,designation,company,department,phone_official,email_official,blood_group,joining_date,photo_path&order=employee_name.asc`,
                {
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            );
            if (!response.ok) throw new Error("Employee list could not be loaded.");
            records = await response.json();

            records.forEach(employee => {
                const option = document.createElement("option");
                option.value = String(employee.employee_no || "");
                option.textContent = `${getEmployeeDisplayName(employee)} (${employee.employee_no || "-"})`;
                select.appendChild(option);
            });

            setStatus(`${records.length} employees loaded.`);

            // Default Employee ID Card Preview
            if (source === "headoffice") {
                const defaultEmployee = records.find(
                    employee => String(employee.employee_no) === "DAL003064"
                );

                if (defaultEmployee) {
                    const employeeNo = String(defaultEmployee.employee_no);
                    select.value = employeeNo;
                    search.value = `${getEmployeeDisplayName(defaultEmployee)} (${employeeNo})`;
                    showEmployee(employeeNo);
                }
            }
        } catch (error) {
            records = [];
            setStatus(error.message || "Unable to load employees.");
        }
    }

    function filterEmployees() {
        const query = search.value.trim().toLocaleLowerCase();
        const filtered = records.filter(employee =>
            (String(employee.employee_name || "").toLocaleLowerCase().includes(query) ||
             String(employee.employee_name_bangla || "").toLocaleLowerCase().includes(query)) ||
            String(employee.employee_no || "").toLocaleLowerCase().includes(query)
        );

        select.innerHTML = '<option value="">Select an employee</option>';
        filtered.forEach(employee => {
            const option = document.createElement("option");
            option.value = String(employee.employee_no || "");
            option.textContent = `${getEmployeeDisplayName(employee)} (${employee.employee_no || "-"})`;
            select.appendChild(option);
        });

        renderSuggestions(filtered);
    }

    function renderSuggestions(filtered) {
        suggestions.innerHTML = "";
        const query = search.value.trim();

        if (!query) {
            suggestions.hidden = true;
            search.setAttribute("aria-expanded", "false");
            return;
        }

        filtered.slice(0, 8).forEach(employee => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "id-card-suggestion-item";
            button.setAttribute("role", "option");

            const name = document.createElement("strong");
            name.textContent = getEmployeeDisplayName(employee);

            const number = document.createElement("small");
            number.textContent = `ID: ${employee.employee_no || "-"}`;

            button.append(name, number);
            button.addEventListener("click", () => {
                const employeeNo = String(employee.employee_no || "");
                search.value = `${getEmployeeDisplayName(employee)} (${employeeNo})`;
                select.value = employeeNo;
                suggestions.hidden = true;
                search.setAttribute("aria-expanded", "false");
                showEmployee(employeeNo);
            });

            suggestions.appendChild(button);
        });

        suggestions.hidden = filtered.length === 0;
        search.setAttribute("aria-expanded", filtered.length ? "true" : "false");
    }

    async function showEmployee(employeeNo) {
        hidePreview();
        if (!employeeNo) return;

        if (!(await verifyEmployeeAdminAccess())) {
            setStatus("Main Admin access is required.");
            return;
        }

        const employee = records.find(item =>
            String(item.employee_no) === String(employeeNo)
        );
        if (!employee) return;

        selectedEmployee = employee;
        setStatus("Loading protected NID information...");

        document.getElementById("idCardName").textContent = getEmployeeDisplayName(employee);
        document.getElementById("idCardNumber").textContent = employee.employee_no || "-";
        document.getElementById("idCardBloodValue").textContent = employee.blood_group || "—";
        const joiningDate = employee.joining_date
            ? (() => {
                const d = new Date(employee.joining_date + "T00:00:00");
                return Number.isNaN(d.getTime())
                    ? employee.joining_date
                    : [
                        String(d.getDate()).padStart(2, "0"),
                        String(d.getMonth() + 1).padStart(2, "0"),
                        d.getFullYear()
                    ].join("-");
            })()
            : "-";
        const isBanglaMode = window.DekkoLanguage?.get?.() === "bn";
        document.getElementById("idCardJoining").textContent =
            (isBanglaMode
                ? "যোগদানের তারিখঃ "
                : "JOINING DATE: ") +
            (isBanglaMode ? toBanglaDigits(joiningDate) : joiningDate);
        document.getElementById("idCardPhone").textContent =
            "Official Phone: " + (employee.phone_official || "-");
        document.getElementById("idCardEmail").textContent =
            employee.email_official || "-";
        document.getElementById("idCardNid").textContent = "-";

        const photoContainer = document.getElementById("idCardPhoto");
        photoContainer.innerHTML = typeof getPhoto === "function"
            ? getPhoto(employee)
            : '<div class="employee-photo-placeholder">No Photo</div>';

        const photo = photoContainer.querySelector("img");
        if (photo) {
            photo.alt = "Employee Photo";
            photo.onerror = () => {
                photoContainer.textContent = "No Photo";
            };
        }

        const qr = document.getElementById("idCardQr");
        qr.innerHTML = "";
        if (typeof QRCode === "undefined") {
            setStatus("QR Code library is unavailable.");
            return;
        }
        new QRCode(qr, {
            text: "https://www.dekkolegacy.com/employees/" + encodeURIComponent(employee.employee_no),
            width: 116,
            height: 116,
            correctLevel: QRCode.CorrectLevel.M
        });

        preview.hidden = false;

        try {
            const response = await fetch(
                `${SUPABASE_URL}/functions/v1/admin-employee-private`,
                {
                    method: "POST",
                    headers: {
                        apikey: SUPABASE_KEY,
                        Authorization: `Bearer ${accessToken}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        source,
                        employee_no: String(employee.employee_no)
                    })
                }
            );

            if (!response.ok) throw new Error("Protected NID request failed.");
            const result = await response.json();

            if (
                !result.success ||
                !result.employee ||
                String(result.employee.employee_no) !== String(employee.employee_no) ||
                !selectedEmployee ||
                String(selectedEmployee.employee_no) !== String(employee.employee_no)
            ) {
                throw new Error("NID information could not be verified.");
            }

            const nidValue = result.employee.nid || "-";
            const isBanglaMode = window.DekkoLanguage?.get?.() === "bn";

            document.querySelector(".id-card-nid").firstChild.textContent =
                isBanglaMode ? "জাতীয় পরিচয়পত্র নম্বর: " : "NID NO.: ";

            document.getElementById("idCardNid").textContent =
                isBanglaMode ? toBanglaDigits(nidValue) : nidValue;
            printButton.disabled = false;
            setStatus("Employee ID Card is ready.");
        } catch (error) {
            document.getElementById("idCardNid").textContent = "Unavailable";
            setStatus("NID could not be loaded. Check Main Admin access and try again.");
        }
    }

    sourceButtons.forEach(button => {
        button.addEventListener("click", () => loadEmployees(button.dataset.idSource));
    });

    search.addEventListener("input", filterEmployees);
    search.addEventListener("keydown", event => {
        if (event.key === "Enter" && !suggestions.hidden) {
            const firstSuggestion = suggestions.querySelector("button");
            if (firstSuggestion) {
                event.preventDefault();
                firstSuggestion.click();
            }
        }
        if (event.key === "Escape") {
            suggestions.hidden = true;
            search.setAttribute("aria-expanded", "false");
        }
    });
    select.addEventListener("change", () => {
        suggestions.hidden = true;
        search.setAttribute("aria-expanded", "false");
        showEmployee(select.value);
    });
    document.addEventListener("dekko:languagechange", () => {
        select.querySelectorAll("option").forEach(option => {
            if (!option.value) return;

            const employee = records.find(item =>
                String(item.employee_no) === String(option.value)
            );

            if (employee) {
                option.textContent =
                    `${getEmployeeDisplayName(employee)} (${employee.employee_no || "-"})`;
            }
        });

        if (selectedEmployee) {
            document.getElementById("idCardName").textContent =
                getEmployeeDisplayName(selectedEmployee);

            search.value =
                `${getEmployeeDisplayName(selectedEmployee)} (${selectedEmployee.employee_no})`;
        } else if (search.value.trim()) {
            filterEmployees();
        }
    });

    printButton.addEventListener("click", () => {
        if (!selectedEmployee || printButton.disabled) return;

        if (window.AndroidEmployeeIdCardPrint &&
            typeof window.AndroidEmployeeIdCardPrint.printEmployeeIdCard === "function") {
            window.AndroidEmployeeIdCardPrint.printEmployeeIdCard();
        } else {
            document.body.classList.add("employee-id-card-print-mode");

            const cleanupPrintMode = () => {
                document.body.classList.remove("employee-id-card-print-mode");
            };

            window.addEventListener("afterprint", cleanupPrintMode, { once: true });
            window.print();
        }
    });

    window.loadEmployeeIdCardEmployees = loadEmployees;
})();
