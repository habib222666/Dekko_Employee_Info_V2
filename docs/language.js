/* DEKKO BILINGUAL LANGUAGE SYSTEM */

(function () {
    "use strict";

    const STORAGE_KEY = "dekko_employee_language";

    const translations = {
        "Corporate HR Portal": "কর্পোরেট এইচআর পোর্টাল",
        "Admin Login": "অ্যাডমিন লগইন",
        "Welcome to Dekko Employee Info!": "ডেক্কো এমপ্লয়ি ইনফো-তে স্বাগতম!",
        "Find employee details, contact numbers, birthdays, holidays, company structure, and department information—all in one place.": "কর্মীদের তথ্য, যোগাযোগ নম্বর, জন্মদিন, ছুটি, কোম্পানির কাঠামো ও বিভাগের তথ্য—সব এক জায়গায় দেখুন।",
        "Staff": "কর্মী",
        "Depts": "বিভাগ",
        "Saved": "সংরক্ষিত",
        "DIRECTORY": "ডিরেক্টরি",
        "This Week": "এই সপ্তাহ",
        "HEAD OFFICE": "প্রধান কার্যালয়",
        "COMMUNICATION": "যোগাযোগ",
        "ADMIN ONLY": "শুধু অ্যাডমিন",
        "MAIN ADMIN ONLY": "শুধু প্রধান অ্যাডমিন",
        "All Employees": "সকল কর্মী",
        "All Departments": "সকল বিভাগ",
        "Head Office Division": "হেড অফিস বিভাগ",
        "Favorite Employees": "প্রিয় কর্মী",
        "Quick Access Contacts": "দ্রুত যোগাযোগ",
        "Employee PABX List": "কর্মীদের PABX তালিকা",
        "All Employee Contracts": "সকল কর্মীর যোগাযোগ",
        "Birthday Calendar": "জন্মদিনের ক্যালেন্ডার",
        "Upcoming Celebrations": "আসন্ন উদযাপন",
        "Holiday Calendar": "ছুটির ক্যালেন্ডার",
        "Annual Scheduled Holidays": "বার্ষিক নির্ধারিত ছুটি",
        "Organogram": "সাংগঠনিক কাঠামো",
        "Company Hierarchy Tree": "কোম্পানির সাংগঠনিক স্তর",
        "E-mail Signature": "ই-মেইল স্বাক্ষর",
        "Head Office & Factory": "হেড অফিস ও ফ্যাক্টরি",
        "Salary Portal": "বেতন ব্যবস্থাপনা",
        "Confidential Payslips & Tax": "গোপনীয় বেতন স্লিপ ও কর",
        "Create New Employee": "নতুন কর্মী যোগ করুন",
        "Add or Update Employee": "কর্মী যোগ বা আপডেট করুন",
        "Employee ID Card": "কর্মী পরিচয়পত্র",
        "Create & Print Employee ID Cards": "কর্মী পরিচয়পত্র তৈরি ও প্রিন্ট",
        "User Management": "ব্যবহারকারী ব্যবস্থাপনা",
        "Create & Manage Users": "ব্যবহারকারী তৈরি ও পরিচালনা",
        "Head Office Layout": "হেড অফিসের বসার বিন্যাস",
        "8th & 6th Floor Seating Plans": "৮ম ও ৬ষ্ঠ তলার বসার পরিকল্পনা",
        "Factory & Production Units": "ফ্যাক্টরি ও উৎপাদন ইউনিট",
        "Birthday Celebrations": "জন্মদিন উদযাপন",
        "Upcoming Next 7 Days": "আগামী ৭ দিনের মধ্যে",
        "Loading birthdays...": "জন্মদিনের তথ্য লোড হচ্ছে...",

        "All Designations": "সকল পদবি",
        "All Blood Groups": "সকল রক্তের গ্রুপ",
        "Search employee...": "কর্মী খুঁজুন...",
        "Search Employee": "কর্মী খুঁজুন",
        "Search": "খুঁজুন",
        "Clear": "মুছুন",
        "View Details": "বিস্তারিত দেখুন",
        "No employees found.": "কোনো কর্মী পাওয়া যায়নি।",
        "Loading...": "লোড হচ্ছে...",
        "Loading employees...": "কর্মীদের তথ্য লোড হচ্ছে...",
        "Loading favorite employees...": "প্রিয় কর্মীদের তথ্য লোড হচ্ছে...",
        "Employee Details": "কর্মীর বিস্তারিত তথ্য",
        "Employee ID": "কর্মী আইডি",
        "Department": "বিভাগ",
        "Designation": "পদবি",
        "Company": "কোম্পানি",
        "Official No.": "অফিসিয়াল নম্বর",
        "Personal No.": "ব্যক্তিগত নম্বর",
        "Email Address": "ইমেইল ঠিকানা",
        "PABX No.": "PABX নম্বর",
        "Blood Group": "রক্তের গ্রুপ",
        "Joining Date": "যোগদানের তারিখ",
        "Service Duration": "চাকরির মেয়াদ",
        "Date of Birth": "জন্মতারিখ",
        "NID No.": "জাতীয় পরিচয়পত্র নম্বর",
        "TIN No.": "TIN নম্বর",
        "QR Code": "QR কোড",
        "Salary Summary": "বেতনের সারসংক্ষেপ",
        "Total Salary": "মোট বেতন",
        "Bank": "ব্যাংক",
        "Cash": "নগদ",
        "Other Allowance": "অন্যান্য ভাতা",
        "Years": "বছর",
        "Months": "মাস",
        "Days": "দিন",
        "Back": "ফিরে যান",
        "No Photo": "ছবি নেই",

        "Select employee": "কর্মী নির্বাচন করুন",
        "Select Photo": "ছবি নির্বাচন করুন",
        "Upload Photo": "ছবি আপলোড করুন",
        "Crop & Move Photo": "ছবি ক্রপ ও সরান",
        "Drag the photo to adjust its position. Use Zoom to resize it.": "ছবির অবস্থান ঠিক করতে টেনে সরান। আকার পরিবর্তনে Zoom ব্যবহার করুন।",
        "Zoom": "জুম",
        "Cancel": "বাতিল",
        "Confirm & Upload": "নিশ্চিত করুন ও আপলোড করুন",
        "Edit Existing Employee": "বিদ্যমান কর্মীর তথ্য সম্পাদনা",
        "Employee Category": "কর্মীর বিভাগ",
        "Search Employee by Name or ID": "নাম বা আইডি দিয়ে কর্মী খুঁজুন",
        "View Employee Details & Edit": "কর্মীর তথ্য দেখুন ও সম্পাদনা করুন",
        "Add New Employee (Head Office)": "নতুন কর্মী যোগ করুন (হেড অফিস)",
        "Add New Employee (Factory)": "নতুন কর্মী যোগ করুন (ফ্যাক্টরি)",
        "Employee Name": "কর্মীর নাম",
        "Save Employee": "কর্মীর তথ্য সংরক্ষণ করুন",
        "Edit Last Saved Employee": "সর্বশেষ সংরক্ষিত কর্মীর তথ্য সম্পাদনা",
        "Bank Name": "ব্যাংকের নাম",
        "Account No.": "হিসাব নম্বর",
        "Save": "সংরক্ষণ করুন",
        "Update": "আপডেট করুন",
        "Update Employee": "কর্মীর তথ্য আপডেট করুন",
        "Login": "লগইন",
        "Logout": "লগআউট",
        "Email": "ইমেইল",
        "Password": "পাসওয়ার্ড",
        "Remember Login": "লগইন মনে রাখুন",
        "Forgot Password?": "পাসওয়ার্ড ভুলে গেছেন?",
        "Reset Password": "পাসওয়ার্ড রিসেট",
        "New Password": "নতুন পাসওয়ার্ড",
        "Confirm Password": "পাসওয়ার্ড নিশ্চিত করুন",
        "Update Password": "পাসওয়ার্ড আপডেট করুন",

        "Holiday type": "ছুটির ধরন",
        "Government Holiday": "সরকারি ছুটি",
        "Office Holiday": "অফিস ছুটি",
        "Weekly Holiday": "সাপ্তাহিক ছুটি",
        "Special Working Day": "বিশেষ কর্মদিবস",
        "Title": "শিরোনাম",
        "Holiday title": "ছুটির শিরোনাম",
        "Description": "বিবরণ",
        "Optional description": "ঐচ্ছিক বিবরণ",
        "Save Holiday": "ছুটি সংরক্ষণ করুন",
        "Cancel Edit": "সম্পাদনা বাতিল করুন",

        "HAPPY": "শুভ",
        "Birthday": "জন্মদিন",
        "Wishing you a memorable birthday filled with joy and wonderful moments.": "আপনার জন্মদিন আনন্দ ও সুন্দর মুহূর্তে ভরে উঠুক।",
        "January": "জানুয়ারি",
        "February": "ফেব্রুয়ারি",
        "March": "মার্চ",
        "April": "এপ্রিল",
        "May": "মে",
        "June": "জুন",
        "July": "জুলাই",
        "August": "আগস্ট",
        "September": "সেপ্টেম্বর",
        "October": "অক্টোবর",
        "November": "নভেম্বর",
        "December": "ডিসেম্বর",
        "Print": "প্রিন্ট",
        "Download Excel": "Excel ডাউনলোড",
        "Download PDF": "PDF ডাউনলোড",

        "Head Office": "হেড অফিস",
        "Factory": "ফ্যাক্টরি",
        "Old Logo": "পুরোনো লোগো",
        "New Logo": "নতুন লোগো",
        "Previous Head Office Signature Editor": "পূর্ববর্তী হেড অফিস স্বাক্ষর এডিটর",
        "Previous Factory Signature Editor": "পূর্ববর্তী ফ্যাক্টরি স্বাক্ষর এডিটর",
        "Updated Head Office Signature Editor": "আপডেট করা হেড অফিস স্বাক্ষর এডিটর",
        "Updated Factory Signature Editor": "আপডেট করা ফ্যাক্টরি স্বাক্ষর এডিটর",
        "Niraan Signature Editor": "নিরান স্বাক্ষর এডিটর",

        "Chairman → Executive Director → Department Heads → Employees": "চেয়ারম্যান → নির্বাহী পরিচালক → বিভাগীয় প্রধান → কর্মীবৃন্দ",
        "Department Head": "বিভাগীয় প্রধান",
        "Enter designation": "পদবি লিখুন",
        "Choose or type department": "বিভাগ নির্বাচন করুন বা লিখুন",

        "Human Resources": "মানবসম্পদ বিভাগ",
        "HR & Admin": "এইচআর ও প্রশাসন",
        "Administration": "প্রশাসন বিভাগ",
        "Accounts": "হিসাব বিভাগ",
        "Accounts & Finance": "হিসাব ও অর্থ বিভাগ",
        "Finance": "অর্থ বিভাগ",
        "IT": "তথ্যপ্রযুক্তি বিভাগ",
        "Information Technology": "তথ্যপ্রযুক্তি বিভাগ",
        "Commercial": "কমার্শিয়াল বিভাগ",
        "Marketing": "মার্কেটিং বিভাগ",
        "Sales": "বিক্রয় বিভাগ",
        "Merchandising": "মার্চেন্ডাইজিং বিভাগ",
        "Production": "উৎপাদন বিভাগ",
        "Quality": "কোয়ালিটি বিভাগ",
        "Quality Control": "মান নিয়ন্ত্রণ বিভাগ",
        "Store": "স্টোর বিভাগ",
        "Engineering": "ইঞ্জিনিয়ারিং বিভাগ",
        "Maintenance": "রক্ষণাবেক্ষণ বিভাগ",
        "Supply Chain": "সাপ্লাই চেইন বিভাগ",
        "Compliance": "কমপ্লায়েন্স বিভাগ",
        "Audit": "অডিট বিভাগ",
        "Design": "ডিজাইন বিভাগ",
        "Sample": "স্যাম্পল বিভাগ",
        "Cutting": "কাটিং বিভাগ",
        "Sewing": "সেলাই বিভাগ",
        "Finishing": "ফিনিশিং বিভাগ",
        "Security": "নিরাপত্তা বিভাগ",

        "Managing Director": "ব্যবস্থাপনা পরিচালক",
        "Executive Director": "নির্বাহী পরিচালক",
        "General Manager": "জেনারেল ম্যানেজার",
        "Deputy General Manager": "ডেপুটি জেনারেল ম্যানেজার",
        "Assistant General Manager": "অ্যাসিস্ট্যান্ট জেনারেল ম্যানেজার",
        "Senior Manager": "সিনিয়র ম্যানেজার",
        "Manager": "ম্যানেজার",
        "Assistant Manager": "অ্যাসিস্ট্যান্ট ম্যানেজার",
        "Asst. Manager": "অ্যাসিস্ট্যান্ট ম্যানেজার",
        "Deputy Manager": "ডেপুটি ম্যানেজার",
        "Senior Executive": "সিনিয়র এক্সিকিউটিভ",
        "Executive": "এক্সিকিউটিভ",
        "Assistant": "অ্যাসিস্ট্যান্ট",
        "Officer": "অফিসার",
        "Senior Officer": "সিনিয়র অফিসার",
        "Assistant Officer": "অ্যাসিস্ট্যান্ট অফিসার",
        "Supervisor": "সুপারভাইজার",
        "Senior Supervisor": "সিনিয়র সুপারভাইজার",
        "Team Leader": "টিম লিডার",
        "Department Head": "বিভাগীয় প্রধান"
    };

    // Verified employee-name Bengali spellings can be added here later.
    // Original Supabase employee names are never changed.
    const employeeNameTranslations = {};

    function getLanguage() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
        } catch (_) {
            return "en";
        }
    }

    const originalTextNodes = new WeakMap();
    const originalAttributes = new WeakMap();

    function translateText(value, language) {
        const original = String(value ?? "");
        if (language !== "bn") return original;

        const trimmed = original.trim();
        if (!trimmed) return original;

        let translated = translations[trimmed];

        if (!translated) {
            let match = trimmed.match(/^(\d+)\s+employees?\s+found$/i);
            if (match) translated = `${match[1]} জন কর্মী পাওয়া গেছে`;

            match = trimmed.match(/^(\d+)\s+DEPTS?$/i);
            if (!translated && match) translated = `${match[1]}টি বিভাগ`;

            match = trimmed.match(/^(\d+)\s+SAVED$/i);
            if (!translated && match) translated = `${match[1]}টি সংরক্ষিত`;

            match = trimmed.match(/^(\d+)\s+Employees?$/i);
            if (!translated && match) translated = `${match[1]} জন কর্মী`;

            match = trimmed.match(/^(\d+)\s+Years?,\s*(\d+)\s+Months?,\s*(\d+)\s+Days?$/i);
            if (!translated && match) {
                translated = `${match[1]} বছর, ${match[2]} মাস, ${match[3]} দিন`;
            }

            match = trimmed.match(/^Loading birthdays\.\.\.$/i);
            if (!translated && match) translated = "জন্মদিনের তথ্য লোড হচ্ছে...";
        }

        if (!translated) return original;

        const leading = original.match(/^\s*/)?.[0] || "";
        const trailing = original.match(/\s*$/)?.[0] || "";
        return leading + translated + trailing;
    }

    function translateTree(root, language) {
        if (!root) return;

        const processText = (node) => {
            if (!originalTextNodes.has(node)) {
                originalTextNodes.set(node, node.nodeValue);
            }
            const original = originalTextNodes.get(node);
            const translated = translateText(original, language);
            if (node.nodeValue !== translated) node.nodeValue = translated;
        };

        if (root.nodeType === Node.TEXT_NODE) {
            processText(root);
        } else if (root.nodeType === Node.ELEMENT_NODE || root === document) {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) processText(node);

            const elements = root === document
                ? [document.documentElement, ...document.querySelectorAll("*")]
                : [root, ...root.querySelectorAll("*")];

            elements.forEach(element => {
                ["placeholder", "title", "aria-label"].forEach(attribute => {
                    if (!element.hasAttribute(attribute)) return;

                    let stored = originalAttributes.get(element);
                    if (!stored) {
                        stored = {};
                        originalAttributes.set(element, stored);
                    }

                    if (!(attribute in stored)) {
                        stored[attribute] = element.getAttribute(attribute);
                    }

                    const original = stored[attribute];
                    const translated = translateText(original, language);
                    if (element.getAttribute(attribute) !== translated) {
                        element.setAttribute(attribute, translated);
                    }
                });
            });
        }
    }

    function applyLanguage(language) {
        const lang = language === "bn" ? "bn" : "en";
        document.documentElement.lang = lang;

        translateTree(document, lang);

        const englishButton = document.getElementById("dekkoLangEnglish");
        const banglaButton = document.getElementById("dekkoLangBangla");

        if (englishButton && banglaButton) {
            englishButton.classList.toggle("is-active", lang === "en");
            banglaButton.classList.toggle("is-active", lang === "bn");
            englishButton.setAttribute("aria-pressed", String(lang === "en"));
            banglaButton.setAttribute("aria-pressed", String(lang === "bn"));
        }

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {}

        window.DEKKO_LANGUAGE = lang;
        document.dispatchEvent(new CustomEvent("dekko:languagechange", {
            detail: { language: lang }
        }));
    }

    function init() {
        document.getElementById("dekkoLangEnglish")?.addEventListener("click", () => {
            applyLanguage("en");
        });

        document.getElementById("dekkoLangBangla")?.addEventListener("click", () => {
            applyLanguage("bn");
        });

        applyLanguage(getLanguage());

        const observer = new MutationObserver(records => {
            const lang = getLanguage();
            records.forEach(record => {
                if (record.type === "characterData") {
                    translateTree(record.target, lang);
                } else {
                    record.addedNodes.forEach(node => {
                        if (node.nodeType === Node.ELEMENT_NODE ||
                            node.nodeType === Node.TEXT_NODE) {
                            translateTree(node, lang);
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    window.DekkoLanguage = {
        get: getLanguage,
        set: applyLanguage,
        translate: function (englishText) {
            return translateText(englishText, getLanguage());
        },
        translateDepartment: function (department) {
            return translateText(department, getLanguage());
        },
        translateDesignation: function (designation) {
            return translateText(designation, getLanguage());
        },
        translateEmployeeName: function (name) {
            if (getLanguage() !== "bn") return name;
            return employeeNameTranslations[String(name || "").trim()] || name;
        },
        addEmployeeNameTranslation: function (englishName, banglaName) {
            employeeNameTranslations[String(englishName).trim()] = String(banglaName).trim();
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
