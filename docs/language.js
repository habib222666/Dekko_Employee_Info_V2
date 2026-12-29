/* DEKKO BILINGUAL LANGUAGE SYSTEM */

(function () {
    "use strict";

    const STORAGE_KEY = "dekko_employee_language";

    const translations = {
    "← Back": "← পিছনে",

    "NID NO.:": "জাতীয় পরিচয়পত্র নম্বর:",
    "If found, please return": "পাওয়া গেলে অনুগ্রহ করে ফেরত দিন",
    "to the following address.": "নিম্নলিখিত ঠিকানায়।",
    "DEKKO LEGACY GROUP": "ডেক্কো লিগ্যাসি গ্রুপ",
    "Shimanto Shombhar (8th Floor),": "সীমান্ত সম্ভার (৮ম তলা),",
    "Road No. 2, Dhanmondi,": "রোড নং ২, ধানমন্ডি,",
    "Dhaka-1205, Bangladesh.": "ঢাকা-১২০৫, বাংলাদেশ।",
    "Emergency Contact : 09666774400": "জরুরি যোগাযোগ : 09666774400",
    "Authorized Signature": "অনুমোদিত স্বাক্ষর",
    "Issuing Authority": "ইস্যুকারী কর্তৃপক্ষ",

    "Holiday Calendar": "ছুটির ক্যালেন্ডার",
    "Government & Office Holidays": "সরকারি ও অফিস ছুটি",
    "Calendar year": "ক্যালেন্ডারের বছর",
    "Select Month": "মাস নির্বাচন করুন",
    "Loading holiday calendar...": "ছুটির ক্যালেন্ডার লোড হচ্ছে...",
    "Today": "আজ",
        "Sun": "রবি",
        "Mon": "সোম",
        "Tue": "মঙ্গল",
        "Wed": "বুধ",
        "Thu": "বৃহস্পতি",
        "Fri": "শুক্র",
        "Sat": "শনি",
        "Corporate HR Portal": "কর্পোরেট এইচআর পোর্টাল",
        "Admin Login": "এডমিন লগইন",
        "Welcome to Dekko Employee Info!": "ডেকো এমপ্লয়ি ইনফো -তে স্বাগতম!",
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
        "Head Office Corporate": "প্রধান কার্যালয়",
        "2026 CALENDAR": "২০২৬ সালের ক্যালেন্ডার",
        "2027 CALENDAR": "২০২৭ সালের ক্যালেন্ডার",
        "Favorite Employees": "প্রিয় কর্মী",
        "Quick Access Contacts": "দ্রুত যোগাযোগ",
        "Employee PABX List": "কর্মীদের পিএবিএক্স তালিকা",
        "All Employee Contracts": "সকল কর্মীর যোগাযোগ",
        "Birthday Calendar": "জন্মদিনের ক্যালেন্ডার",
        "Upcoming Celebrations": "আসন্ন উদযাপন",
        "Holiday Calendar": "ছুটির ক্যালেন্ডার",
        "Government & Office Holidays": "সরকারি ও অফিস ছুটির দিনসমূহ",
        "Calendar year": "ক্যালেন্ডার বছর",
        "Select Month": "মাস নির্বাচন করুন",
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
        "8th Floor": "৮ম তলা",
        "6th Floor": "৬ষ্ঠ তলা",
        "View Seating Layouts": "সিটিং লেআউট দেখুন",
        "8th & 6th Floor Seating Plans": "৮ম ও ৬ষ্ঠ তলার বসার পরিকল্পনা",
        "Factory & Production Units": "ফ্যাক্টরি ও উৎপাদন ইউনিট",
        "🎂 Birthday Celebrations": "🎂 জন্মদিন উদযাপন",
        "Birthday Celebrations": "জন্মদিন উদযাপন",
        "No birthdays in this month.": "এই মাসে কোনো জন্মদিন নেই।",
        "Sl.": "নং",
        "Upcoming Next 7 Days": "আগামী ৭ দিনের মধ্যে",
        "Loading birthdays...": "জন্মদিনের তথ্য লোড হচ্ছে...",
        "Select a month to view Head Office birthdays.": "প্রধান কার্যালয়ের জন্মদিনগুলো দেখতে একটি মাস নির্বাচন করুন।",
        "Select a month to view Factory birthdays.": "ফ্যাক্টরির জন্মদিনগুলো দেখতে একটি মাস নির্বাচন করুন।",
        "👥 All Employees (Head Office)": "👥 সকল কর্মী (হেড অফিস)",
        "👥 All Employees (Factory)": "👥 সকল কর্মী (ফ্যাক্টরি)",

        "All Designations": "সকল পদবি",
        "All Blood Groups": "সকল রক্তের গ্রুপ",
        "A+": "এ+",
        "A-": "এ-",
        "B+": "বি+",
        "B-": "বি-",
        "AB+": "এবি+",
        "AB-": "এবি-",
        "O+": "ও+",
        "O-": "ও-",
        "Search employee...": "কর্মী খুঁজুন...",
        "Search Employee": "কর্মী খুঁজুন",
        "Search": "খুঁজুন",
        "Clear": "মুছে ফেলুন",
        "View Details": "বিস্তারিত দেখুন",
        "No employees found.": "কোনো কর্মী পাওয়া যায়নি।",
        "Loading...": "লোড হচ্ছে...",
        "Loading employees...": "কর্মীদের তথ্য লোড হচ্ছে...",
        "Loading favorite employees...": "প্রিয় কর্মীদের তথ্য লোড হচ্ছে...",
        "❤️ Favorite Employees (Head Office)": "❤️ প্রিয় কর্মী (প্রধান কার্যালয়)",
        "❤️ Favorite Employees (Factory)": "❤️ প্রিয় কর্মী (কারখানা)",
        "No favorite employees found.": "কোনো প্রিয় কর্মী খুঁজে পাওয়া যায়নি।",
        "Employee Details": "কর্মীর বিস্তারিত তথ্য",
        "Employee ID": "কর্মী আইডি",
        "Department": "বিভাগ",
        "Designation": "পদবি",
        "Company": "কোম্পানি",
        "Dekko Accessories Ltd.": "ডেকো এক্সেসরীজ লিঃ",
        "Agami Accessories Ltd.": "আগামী এক্সেসরীজ লিঃ",
        "Niraan": "নিরান",
        "Official No.": "অফিসিয়াল নম্বর",
        "Personal No.": "ব্যক্তিগত নম্বর",
        "Email Address": "ইমেইল ঠিকানা",
        "PABX No.": "পিএবিএক্স নম্বর",
        "Blood Group": "রক্তের গ্রুপ",
        "Joining Date": "যোগদানের তারিখ",
        "JOINING DATE:": "যোগদানের তারিখঃ",
        "Service Duration": "চাকরির মেয়াদ",
        "Date of Birth": "জন্ম তারিখ",
        "NID No.": "জাতীয় পরিচয়পত্র নম্বর",
        "TIN No.": "টিন নম্বর",
        "QR Code": "কিউআর কোড",
        "Salary Summary": "বেতনের সারসংক্ষেপ",
        "Total Salary": "মোট বেতন",
        "Bank": "ব্যাংক",
        "Cash": "নগদ",
        "Other Allowance": "অন্যান্য ভাতা",
        "Years": "বছর",
        "Months": "মাস",
        "Days": "দিন",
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
        "Govt. Holiday": "সরকারি ছুটি",
        "Special Working Days & Other Entries": "বিশেষ কর্মদিবস ও অন্যান্য",
        "Manage Holiday": "ছুটি ব্যবস্থাপনা",
        "Date": "তারিখ",
        "No holidays this month.": "এই মাসে কোনো ছুটি নেই।",
        "No special working days or other entries this month.": "এই মাসে কোনো বিশেষ কর্মদিবস বা অন্যান্য তথ্য নেই।",
        "Loading calendar data...": "ক্যালেন্ডারের তথ্য লোড হচ্ছে...",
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
        "Wishing you a memorable birthday filled with joy and wonderful moments.": "আপনার জন্মদিনটি আনন্দ ও চমৎকার মুহূর্তগুলোতে পরিপূর্ণ হয়ে উঠুক—এই শুভকামনা রইল।",
        "Wishing you a memorable birthday filled with": "আপনার জন্মদিনটি আনন্দ ও চমৎকার মুহূর্তগুলোতে",
        "joy and wonderful moments.": "পরিপূর্ণ হয়ে উঠুক—এই শুভকামনা রইল।",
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
        "Print / Save as PDF": "প্রিন্ট করুন / পিডিএফ হিসেবে সংরক্ষণ করুন",
        "Employee ID Card is ready.": "কর্মচারী পরিচয়পত্র প্রস্তুত।",
        "Search Employee by Name / ID": "নাম / আইডি দিয়ে কর্মী খুঁজুন",
        "Download Excel": "Excel ডাউনলোড",
        "Download PDF": "PDF ডাউনলোড",
        "🖨️ Print": "🖨️ প্রিন্ট",
        "📊 Download Excel": "📊 Excel ডাউনলোড",
        "📄 Download PDF": "📄 PDF ডাউনলোড",

        "Head Office": "হেড অফিস",
        "Factory": "ফ্যাক্টরি",
        "Old Logo": "পুরোনো লোগো",
        "New Logo": "নতুন লোগো",
        "Previous Head Office Signature Editor": "পূর্ববর্তী হেড অফিস স্বাক্ষর এডিটর",
        "Previous Factory Signature Editor": "পূর্ববর্তী ফ্যাক্টরি স্বাক্ষর এডিটর",
        "Updated Head Office Signature Editor": "আপডেট করা হেড অফিস স্বাক্ষর এডিটর",
        "Updated Factory Signature Editor": "আপডেট করা ফ্যাক্টরি স্বাক্ষর এডিটর",
        "Niraan Signature Editor": "নিরান স্বাক্ষর এডিটর",
        "Dekko & Agami (Head Office)": "ডেকো এন্ড আগামী (হেড অফিস)",
        "Dekko & Agami (Factory)": "ডেকো এন্ড আগামী (ফ্যাক্টরি)",
        "Niraan (Head Office & Factory)": "নিরান (হেড অফিস ও ফ্যাক্টরি)",
        "✉️ E-mail Signature": "✉️ ই-মেইল স্বাক্ষর",


        "Organization Structure": "সাংগঠনিক কাঠামো",
        "Chairman → Executive Director → Department Heads → Employees": "চেয়ারম্যান → নির্বাহী পরিচালক → বিভাগীয় প্রধান → কর্মীবৃন্দ",
        "Choose Organogram": "অর্গানোগ্রাম নির্বাচন করুন",
                "Salary Management": "বেতন ব্যবস্থাপনা",
        "Open Admin Login": "অ্যাডমিন লগইন খুলুন",
        "Head Office Last Month Salary Record": "প্রধান কার্যালয়ের গত মাসের বেতন রেকর্ড",
        "Factory Last Month Salary Record": "কারখানার গত মাসের বেতন রেকর্ড",
        "Last Month Salary Summary": "গত মাসের বেতনের সারসংক্ষেপ",
        "← Back to Salary Section": "← বেতন বিভাগে ফিরে যান",
        "Enter Employee ID or Name": "কর্মচারীর আইডি বা নাম লিখুন",
        "Employee": "কর্মচারী",
        "Year": "বছর",
        "Payment Method": "পরিশোধের মাধ্যম",
        "Rocket": "রকেট",
        "Salary Month": "বেতনের মাস",
        "Select Salary Month": "বেতনের মাস নির্বাচন করুন",
        "View Pay Slip": "বেতন স্লিপ দেখুন",
        "Print Pay Slip": "বেতন স্লিপ প্রিন্ট করুন",
        "Absent Deduction": "অনুপস্থিতির জন্য কর্তন",
        "Remarks": "মন্তব্য",
        "Net Payable Salary": "নিট প্রদেয় বেতন",
        "Net Payable Salary:": "নিট প্রদেয় বেতনঃ",
        "Loading salary information...": "বেতনের তথ্য লোড হচ্ছে...",
        "Enter Employee Name / ID": "কর্মচারীর নাম / আইডি লিখুন",
        "Serial": "ক্রমিক",
        "(Single Pay Slip)": "(একক বেতন স্লিপ)",
        "(Double Pay Slip)": "(দ্বৈত বেতন স্লিপ)",
        "Department Head": "বিভাগীয় প্রধান",
        "Enter designation": "পদবি লিখুন",
        "Choose or type department": "বিভাগ নির্বাচন করুন বা লিখুন",

        "Commercial": "কমার্শিয়াল",
        "CRD": "সিআরডি",
        "Customer Service": "কাস্টমার সার্ভিস",
        "Finance & Accounts": "অর্থ ও হিসাব",
        "Global Account Management": "গ্লোবাল অ্যাকাউন্ট ম্যানেজমেন্ট",
        "HR & Administration": "এইচআর ও প্রশাসন",
        "Internal Audit": "ইন্টারনাল অডিট",
        "IT Services": "আইটি পরিষেবা",
        "Management": "ব্যবস্থাপনা",
        "Niran": "নিরান",
        "Operations & Analysis": "অপারেশন ও বিশ্লেষণ",
        "Operations & MIS": "অপারেশন ও এমআইএস",
        "Product Development": "পণ্য উন্নয়ন",
        "Project & Process Development": "প্রকল্প ও প্রক্রিয়া উন্নয়ন",
        "Project and Process Improvement": "প্রকল্প ও প্রক্রিয়ার উন্নতি",
        "Sales & Marketing": "সেলস এন্ড মার্কের্টং",
        "S & M (Team Dekko)": "সেলস এন্ড মার্কের্টং (টিম ডেকো)",
        "S & M (Team Badiuzzaman)": "সেলস এন্ড মার্কের্টং (টিম বদিউজ্জামান)",
        "S & M (Team Hamid)": "সেলস এন্ড মার্কের্টং (টিম হামিদ)",
        "S & M (Team Nafiam)": "সেলস এন্ড মার্কের্টং (টিম নাফিয়াম)",
        "S & M (Team Siddarth)": "সেলস এন্ড মার্কের্টং (টিম সিদ্ধার্থ)",
        "Sample & Design": "নমুনা ও ডিজাইন",
        "Show Trims (S & M)": "শো ট্রিমস (এস ও এম)",
        "Supply Chain Management": "সাপ্লাই চেইন ম্যানেজমেন্ট",
        "Willkins": "উইলকিন্স",
        "Compliance & Audit": "কমপ্লায়েন্স ও অডিট",
        "Finished Goods Distribution Store": "সমাপ্ত পণ্য বিতরণ স্টোর",
        "HR & Payroll": "এইচআর-পে-রোল",
        "HSE": "এইচএসই",
        "IE & Planning": "আইই ও পরিকল্পনা",
        "IT": "আইটি",
        "Maintenance": "রক্ষণাবেক্ষণ",
        "Metal Buttons & Trims": "মেটাল বাটন ও ট্রিমস",
        "Narrow Fabric": "ন্যারো ফ্যাব্রিক",
        "Offset": "অফসেট",
        "Offset, PVC, Gum Tape, Leather Patch Unit": "অফসেট, পিভিসি, গাম টেপ, লেদার প্যাচ ইউনিট ",
        "Operations & Merchandising": "অপারেশন ও মার্চেন্ডাইজিং",
        "Payroll, HR": "পে-রোল, এইচআর",
        "PFL": "পিএফএল",
        "PFL & HTS": "পিএফএল ও এইচটিএস",
        "PFL & HTS, Screen Print Unit": "পিএফএল ও এইচটিএস, স্ক্রিন প্রিন্ট ইউনিট",
        "Plastic Button": "প্লাস্টিক বাটন",
        "Poly & Plastic": "পলি ও প্লাস্টিক",
        "Pre press": "প্রি প্রেস",
        "Product Development & Merchandising": "পণ্য উন্নয়ন ও মার্চেন্ডাইজিং",
        "Production": "উৎপাদন",
        "PVC & Paper Unit": "পিভিসি ও পেপার ইউনিট",
        "QAD": "কিউএডি",
        "RFID": "আরএফআইডি",
        "R & D": "আর এনড ডি",
        "Chemicals & Main Store": "রসায়ন ও প্রধান স্টোর",
        "Sample Development": "নমুনা উন্নয়ন",
        "Screen Print": "স্ক্রিন প্রিন্ট",
        "Woven Labels": "ওভেন লেবেল",

        "Managing Director": "ব্যবস্থাপনা পরিচালক",
        "Executive Director": "এক্সিকিউটিভ ডিরেক্টর",
        "General Manager": "জেনারেল ম্যানেজার",
        "Deputy General Manager": "ডেপুটি জেনারেল ম্যানেজার",
        "Assistant General Manager": "অ্যাসিস্ট্যান্ট জেনারেল ম্যানেজার",
        "Senior Manager": "সিনিয়র ম্যানেজার",
        "Manager": "ম্যানেজার",
        "Assistant Manager": "অ্যাসিস্ট্যান্ট ম্যানেজার",
        "Asst. Manager": "অ্যাসিস্ট্যান্ট ম্যানেজার",
        "Deputy Manager": "ডেপুটি ম্যানেজার",
        "Senior Executive": "সিনিয়র এক্সিকিউটিভ",
        "Sr. Executive": "সিনিয়র এক্সিকিউটিভ",
        "Executive": "এক্সিকিউটিভ",
        "Jr. Executive": "জুনিয়র এক্সিকিউটিভ",
        "Assistant": "অ্যাসিস্ট্যান্ট",
        "Officer": "অফিসার",
        "Senior Officer": "সিনিয়র অফিসার",
        "Assistant Officer": "অ্যাসিস্ট্যান্ট অফিসার",
        "Supervisor": "সুপারভাইজার",
        "Senior Supervisor": "সিনিয়র সুপারভাইজার",
        "Team Leader": "টিম লিডার",
        "ED": "এক্সিকিউটিভ ডিরেক্টর",
        "Executive Director (ED)": "এক্সিকিউটিভ ডিরেক্টর",
        "Chief Financial Officer": "চিফ ফিন্যান্সিয়াল অফিসার",
        "CFO": "চিফ ফিন্যান্সিয়াল অফিসার",
        "Chief Financial Officer (CFO)": "চিফ ফিন্যান্সিয়াল অফিসার",
        "Chief Marketing Officer": "চিফ মার্কেটিং অফিসার",
        "CMO": "চিফ মার্কেটিং অফিসার",
        "Chief Marketing Officer (CMO)": "চিফ মার্কেটিং অফিসার",
        "Head of Operation": "হেড অফ অপারেশন",
        "General Manager & Head": "জেনারেল ম্যানেজার অ্যান্ড হেড",
        "Head of General Operations": "হেড অফ জেনারেল অপারেশনস",
        "Head of Planning": "হেড অফ প্ল্যানিং",
        "Head of Supply Chain Management": "হেড অফ সাপ্লাই চেইন ম্যানেজমেন্ট",
        "Head of HR & Administration": "হেড অফ এইচআর অ্যান্ড অ্যাডমিনিস্ট্রেশন",
        "Divisional Head": "ডিভিশনাল হেড",
        "Head of CS": "হেড অফ সিএস",
        "DGM": "ডেপুটি জেনারেল ম্যানেজার",
        "Deputy General Manager (DGM)": "ডেপুটি জেনারেল ম্যানেজার",
        "Regional Sales Head (DGM)": "রিজিওনাল সেলস হেড",
        "Asst. General Manager": "অ্যাসিস্ট্যান্ট জেনারেল ম্যানেজার",
        "AGM": "অ্যাসিস্ট্যান্ট জেনারেল ম্যানেজার",
        "Asst. General Manager (AGM)": "অ্যাসিস্ট্যান্ট জেনারেল ম্যানেজার",
        "Team Lead AGM": "টিম লিড",
        "Sr. Manager": "সিনিয়র ম্যানেজার",
        "In Charge": "ইন-চার্জ",
        "Lab Manager": "ল্যাব ম্যানেজার",
        "Dy. Manager": "ডেপুটি ম্যানেজার",
        "Regional Team Lead": "রিজিওনাল টিম লিড",
        "CS Team Lead": "সিএস টিম লিড",
        "Team Lead": "টিম লিড",
        "Sr. Designer": "সিনিয়র ডিজাইনার",
        "Sr. Creative Designer": "সিনিয়র ক্রিয়েটিভ ডিজাইনার",
        "Sr. Supervisor": "সিনিয়র সুপারভাইজার",
        "Sr. Production Officer": "সিনিয়র প্রোডাকশন অফিসার",
        "Sr. Welfare Officer": "সিনিয়র ওয়েলফেয়ার অফিসার",
        "Sr. Assistant": "সিনিয়র অ্যাসিস্ট্যান্ট",
        "Sr. Operator": "সিনিয়র অপারেটর",
        "Sr. Proof Reader": "সিনিয়র প্রুফ রিডার",
        "Executive-ECR": "এক্সিকিউটিভ-ইসিআর",
        "Designer": "ডিজাইনার",
        "Graphics Designer": "গ্রাফিক্স ডিজাইনার",
        "3D Designer": "থ্রিডি ডিজাইনার",
        "Fashion Designer": "ফ্যাশন ডিজাইনার",
        "Interior Designer": "ইন্টেরিয়র ডিজাইনার",
        "Creative Designer": "ক্রিয়েটিভ ডিজাইনার",
        "Supply Chain Analyst": "সাপ্লাই চেইন অ্যানালিস্ট",
        "Medical Officer": "মেডিকেল অফিসার",
        "Chemist": "কেমিস্ট",
        "Operator": "অপারেটর",
        "Sub Assistant Engineer": "সাব-অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার",
        "Sub Asst. Engineer": "সাব-অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার",
        "Jr. Merchandiser": "জুনিয়র মার্চেন্ডাইজার",
        "Jr. Supervisor": "জুনিয়র সুপারভাইজার",
        "Jr. Operator": "জুনিয়র অপারেটর",
        "Jr. Officer": "জুনিয়র অফিসার",
        "Data Management Officer": "ডেটা ম্যানেজমেন্ট অফিসার",
        "DMO": "ডেটা ম্যানেজমেন্ট অফিসার",
        "Data Management Officer (DMO)": "ডেটা ম্যানেজমেন্ট অফিসার",
        "Pattern Master": "প্যাটার্ন মাস্টার",
        "Data Entry Operator": "ডেটা এন্ট্রি অপারেটর",
        "Computer Operator": "কম্পিউটার অপারেটর",
        "Store Keeper": "স্টোর কিপার",
        "Jr. Operator (Store)": "জুনিয়র অপারেটর (স্টোর)",
        "Intern": "ইন্টার্ন",
        "Messenger": "মেসেঞ্জার",
        "Office Assistant": "অফিস অ্যাসিস্ট্যান্ট",
        "Driver": "ড্রাইভার",
        "Delivery Man": "ডেলিভারি ম্যান",
        "Monthly Pay Slip Generator": "মাসিক বেতন স্লিপ তৈরি",
        "Manual Salary Entry & Adjustment": "ম্যানুয়াল বেতন এন্ট্রি ও সংশোধন",
        "Present Days": "উপস্থিতির দিন",
        "Leave Days": "ছুটির দিন",
        "Working Days": "কর্মদিবস",
        "Absent Days": "অনুপস্থিতির দিন",
        "Earnings Breakdown": "আয়ের বিবরণ",
        "Deductions Breakdown": "কর্তনের বিবরণ",
        "Advance Income Tax (AIT)": "অগ্রিম আয়কর (AIT)",
        "Lunch Bill": "দুপুরের খাবারের বিল",
        "Excess Mobile Bill": "অতিরিক্ত মোবাইল বিল",
        "Loan Repayment": "ঋণ পরিশোধ",
        "Other Deductions": "অন্যান্য কর্তন",
        "Total Earnings:": "মোট আয়ঃ",
        "Total Deductions:": "মোট কর্তনঃ",
        "Enter remarks": "মন্তব্য লিখুন",
        "Bank Transfer": "ব্যাংক ট্রান্সফার",
        "Net Pay": "নিট বেতন",
        "Edit Salary": "বেতন সম্পাদনা",
        "Save Salary": "বেতন সংরক্ষণ করুন",
        "Update Salary": "বেতন আপডেট করুন",
        "Last Month Salary Record": "গত মাসের বেতনের রেকর্ড",
        "Search by Employee Name / ID": "কর্মীর নাম / আইডি দিয়ে খুঁজুন",
        "Loading saved salary...": "সংরক্ষিত বেতন লোড হচ্ছে...",
        "Salary loaded. Make changes and click Update Salary.": "বেতন লোড হয়েছে। পরিবর্তন করে Update Salary চাপুন।",
        "Edit cancelled. Original saved salary restored.": "সম্পাদনা বাতিল হয়েছে। আগের সংরক্ষিত বেতন ফিরিয়ে আনা হয়েছে।",
        "Saving...": "সংরক্ষণ হচ্ছে...",
        "Salary updated successfully.": "বেতন সফলভাবে আপডেট হয়েছে।",
        "Salary saved successfully.": "বেতন সফলভাবে সংরক্ষিত হয়েছে।",
        "Select an employee first.": "প্রথমে একজন কর্মী নির্বাচন করুন।",
        "Select an employee.": "একজন কর্মী নির্বাচন করুন।",
        "Select a valid employee.": "সঠিক কর্মী নির্বাচন করুন।",
        "Select a valid salary month.": "সঠিক বেতনের মাস নির্বাচন করুন।",
        "Select a valid month.": "সঠিক মাস নির্বাচন করুন।",
        "Deductions cannot exceed total earnings.": "মোট কর্তনের পরিমাণ মোট আয়ের বেশি হতে পারবে না।",
        "Access denied.": "প্রবেশের অনুমতি নেই।",
        "Invalid amount": "ভুল পরিমাণ",
        "Loading Pay Slip...": "বেতন স্লিপ লোড হচ্ছে...",
        "Pay Slip request failed": "বেতন স্লিপের অনুরোধ ব্যর্থ হয়েছে",
        "Could not load employee bank details.": "কর্মীর ব্যাংক হিসাবের তথ্য লোড করা যায়নি।",
        "Pay Slip page could not be opened.": "বেতন স্লিপ পেজ খোলা যায়নি।",
        "For the Month of": "বেতন মাস:",
        "Factory:": "কারখানা:",
        "Head Office:": "প্রধান কার্যালয়:",
        "Phone:": "ফোন:",
        "Allowances (legacy record)": "ভাতা (পুরোনো রেকর্ড)",
        "PAY SLIP": "বেতন স্লিপ",
        "Payment Method:": "পেমেন্টের মাধ্যম:",
        "Employee & Attendance Information": "কর্মী ও উপস্থিতির তথ্য",
        "Pay Period": "বেতনকাল",
        "Earning": "আয়",
        "+ Earnings Breakdown": "+ আয়ের বিশদ বিবরণ",
        "- Deductions Breakdown": "- কর্তনের বিশদ বিবরণ",
        "Particulars": "বিবরণ",
        "Amount": "পরিমাণ",
        "Basic Salary": "মূল বেতন",
        "House Rent Allowance": "বাড়ি ভাড়া ভাতা",
        "Medical Allowance": "চিকিৎসা ভাতা",
        "Conveyance Allowance": "যাতায়াত ভাতা",
        "Basic Salary (60%)": "মূল বেতন (৬০%)",
        "House Rent Allowance (30%)": "বাড়ি ভাড়া ভাতা (৩০%)",
        "Medical Allowance (5%)": "চিকিৎসা ভাতা (৫%)",
        "Conveyance Allowance (5%)": "যাতায়াত ভাতা (৫%)",
        "Payable Salary": "প্রদেয় বেতন",
        "Others Allowance": "অন্যান্য ভাতা",
        "Deduct": "কর্তন",
        "Absent Amount": "অনুপস্থিতির জন্য কর্তন",
        "Employee Provident Fund (legacy)": "কর্মী ভবিষ্য তহবিল (পুরোনো রেকর্ড)",
        "Health Insurance (legacy)": "স্বাস্থ্য বীমা (পুরোনো রেকর্ড)",
        "Deductions (legacy record)": "কর্তন (পুরোনো রেকর্ড)",
        "Remarks:": "মন্তব্য:",
        "NET PAY (BDT)": "নিট বেতন (টাকা)",
        "Net Pay (In Words):": "নিট বেতন (কথায়):",
        "Authorized Signature": "অনুমোদিত স্বাক্ষর",
        "HR Department": "মানবসম্পদ বিভাগ",
        "ADMIN COPY": "প্রশাসনিক কপি",
        "EMPLOYEE COPY": "কর্মীর কপি",
        "Android PDF printing is unavailable. Please reopen the app and try again.": "Android PDF প্রিন্টিং সুবিধা পাওয়া যাচ্ছে না। অ্যাপটি আবার খুলে চেষ্টা করুন।",
        "Pay Slip is not ready for printing.": "বেতন স্লিপ প্রিন্টের জন্য প্রস্তুত নয়।",
        "Android Landscape PDF printing is unavailable. Please rebuild the app.": "Android Landscape PDF প্রিন্টিং সুবিধা পাওয়া যাচ্ছে না। অ্যাপটি আবার Build করুন।",
        "This is a system-generated payslip. For any query, please contact the HR Department.": "এটি সিস্টেমের মাধ্যমে তৈরি বেতন স্লিপ। কোনো প্রশ্ন থাকলে HR Department-এর সঙ্গে যোগাযোগ করুন।",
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

            match = trimmed.match(/^Loading (Head Office|Factory) birthdays\.\.\.$/i);
            if (!translated && match) {
                translated = (translations[match[1]] || match[1]) +
                    "-এর জন্মদিনের তথ্য লোড হচ্ছে...";
            }

            match = trimmed.match(/^Birthday List\s*-\s*(Head Office|Factory)\s*-\s*(January|February|March|April|May|June|July|August|September|October|November|December)$/i);
            if (!translated && match) {
                translated = "জন্মদিনের তালিকা - " +
                    (translations[match[1]] || match[1]) + " - " +
                    (translations[match[2]] || match[2]);
            }

        }

        if (!translated) return original;

        const leading = original.match(/^\s*/)?.[0] || "";
        const trailing = original.match(/\s*$/)?.[0] || "";
        const banglaDigits = "০১২৩৪৫৬৭৮৯";
        translated = translated.replace(/[0-9]/g, digit =>
            banglaDigits[Number(digit)]
        );
        return leading + translated + trailing;
    }

    function translateTree(root, language) {
        if (!root) return;

        const processText = (node) => {
            let stored = originalTextNodes.get(node);

            if (!stored) {
                stored = {
                    original: node.nodeValue,
                    translated: null
                };
                originalTextNodes.set(node, stored);
            } else if (node.nodeValue !== stored.translated) {
                stored.original = node.nodeValue;
            }

            const translated = translateText(stored.original, language);
            stored.translated = translated;

            if (node.nodeValue !== translated) {
                node.nodeValue = translated;
            }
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
