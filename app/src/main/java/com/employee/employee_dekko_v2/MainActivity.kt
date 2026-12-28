package com.employee.employee_dekko_v2

import android.annotation.SuppressLint
import android.content.Context
import android.content.ContentValues
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.widget.Toast
import android.print.PrintAttributes
import android.print.PrintManager
import android.webkit.JavascriptInterface
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private class PaySlipPdfBridge(
        private val activity: MainActivity,
        private val webView: WebView
    ) {
        @JavascriptInterface
        fun downloadPaySlipPdf() {
            activity.runOnUiThread {
                val printManager =
                    activity.getSystemService(Context.PRINT_SERVICE) as PrintManager
                val adapter = webView.createPrintDocumentAdapter("Pay Slip")
                printManager.print(
                    "Pay Slip",
                    adapter,
                    PrintAttributes.Builder().build()
                )
            }
        }

        @JavascriptInterface
        fun downloadPaySlipPdfLandscape() {
            activity.runOnUiThread {
                val printManager =
                    activity.getSystemService(Context.PRINT_SERVICE) as PrintManager
                val adapter = webView.createPrintDocumentAdapter("Pay Slip - Double")
                val attributes = PrintAttributes.Builder()
                    .setMediaSize(PrintAttributes.MediaSize.ISO_A4.asLandscape())
                    .build()
                printManager.print("Pay Slip - Double", adapter, attributes)
            }
        }
    }


    private class EmployeeIdCardPrintBridge(
        private val activity: MainActivity,
        private val webView: WebView
    ) {
        @JavascriptInterface
        fun printEmployeeIdCard() {
            android.util.Log.i("EmployeeIdCardPrint", "Bridge method called")

            activity.runOnUiThread {
                try {
                    android.util.Log.i("EmployeeIdCardPrint", "Starting Android print")

                    val printManager =
                        activity.getSystemService(Context.PRINT_SERVICE) as PrintManager

                    val adapter = webView.createPrintDocumentAdapter("Employee ID Card")

                    val attributes = PrintAttributes.Builder()
                        .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                        .build()

                    val printJob = printManager.print(
                        "Employee ID Card",
                        adapter,
                        attributes
                    )

                    android.util.Log.i(
                        "EmployeeIdCardPrint",
                        "Print job created: ${printJob.id}"
                    )

                } catch (error: Exception) {
                    android.util.Log.e(
                        "EmployeeIdCardPrint",
                        "Print failed",
                        error
                    )

                    Toast.makeText(
                        activity,
                        "ID Card print failed: ${error.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
        }
    }
    private class BirthdayExportBridge(
        private val activity: MainActivity,
        private val webView: WebView
    ) {
        @JavascriptInterface
        fun printBirthdayList() {
            activity.runOnUiThread {
                try {
                    val printManager =
                        activity.getSystemService(Context.PRINT_SERVICE) as PrintManager
                    val adapter = webView.createPrintDocumentAdapter("Birthday List")
                    printManager.print(
                        "Birthday List",
                        adapter,
                        PrintAttributes.Builder().build()
                    )
                } catch (error: Exception) {
                    Toast.makeText(
                        activity,
                        "Birthday print failed: ${error.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
            }
        }

        @JavascriptInterface
        fun saveBirthdayExcel(base64Html: String, requestedFileName: String): Boolean {
            var savedUri: android.net.Uri? = null
            return try {
                val bytes = Base64.decode(base64Html, Base64.DEFAULT)
                if (bytes.isEmpty()) throw IllegalArgumentException("Empty Excel data")

                val safeFileName = requestedFileName
                    .replace(Regex("[^A-Za-z0-9._-]"), "_")
                    .let { if (it.endsWith(".xls")) it else "$it.xls" }

                val values = ContentValues().apply {
                    put(MediaStore.MediaColumns.DISPLAY_NAME, safeFileName)
                    put(
                        MediaStore.MediaColumns.MIME_TYPE,
                        "application/vnd.ms-excel"
                    )
                    put(
                        MediaStore.MediaColumns.RELATIVE_PATH,
                        Environment.DIRECTORY_DOWNLOADS
                    )
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        put(MediaStore.MediaColumns.IS_PENDING, 1)
                    }
                }

                savedUri = activity.contentResolver.insert(
                    MediaStore.Downloads.EXTERNAL_CONTENT_URI,
                    values
                ) ?: throw IllegalStateException("Could not create Excel file")

                activity.contentResolver.openOutputStream(savedUri!!).use { stream ->
                    if (stream == null) throw IllegalStateException("Could not open Excel file")
                    stream.write(bytes)
                    stream.flush()
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val completed = ContentValues().apply {
                        put(MediaStore.MediaColumns.IS_PENDING, 0)
                    }
                    activity.contentResolver.update(savedUri!!, completed, null, null)
                }

                activity.runOnUiThread {
                    Toast.makeText(
                        activity,
                        "Excel saved in Downloads/$safeFileName",
                        Toast.LENGTH_LONG
                    ).show()
                }
                true
            } catch (error: Exception) {
                savedUri?.let { activity.contentResolver.delete(it, null, null) }
                activity.runOnUiThread {
                    Toast.makeText(
                        activity,
                        "Excel save failed: ${error.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
                false
            }
        }
    }

    private class SignaturePngBridge(
        private val activity: MainActivity
    ) {
        @JavascriptInterface
        fun saveSignaturePng(base64Png: String): Boolean {
            var savedUri: android.net.Uri? = null
            return try {
                val bytes = Base64.decode(base64Png, Base64.DEFAULT)
                if (bytes.isEmpty()) throw IllegalArgumentException("Empty PNG")

                val values = ContentValues().apply {
                    put(MediaStore.MediaColumns.DISPLAY_NAME, "Email_Signature.png")
                    put(MediaStore.MediaColumns.MIME_TYPE, "image/png")
                    put(
                        MediaStore.MediaColumns.RELATIVE_PATH,
                        Environment.DIRECTORY_DOWNLOADS + "/Dekko Signatures"
                    )
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        put(MediaStore.MediaColumns.IS_PENDING, 1)
                    }
                }

                savedUri = activity.contentResolver.insert(
                    MediaStore.Downloads.EXTERNAL_CONTENT_URI,
                    values
                ) ?: throw IllegalStateException("Could not create PNG file")

                activity.contentResolver.openOutputStream(savedUri!!).use { stream ->
                    if (stream == null) throw IllegalStateException("Could not open PNG file")
                    stream.write(bytes)
                    stream.flush()
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val completed = ContentValues().apply {
                        put(MediaStore.MediaColumns.IS_PENDING, 0)
                    }
                    activity.contentResolver.update(savedUri!!, completed, null, null)
                }

                activity.runOnUiThread {
                    Toast.makeText(
                        activity,
                        "PNG saved in Downloads/Dekko Signatures",
                        Toast.LENGTH_LONG
                    ).show()
                }
                true
            } catch (error: Exception) {
                savedUri?.let { activity.contentResolver.delete(it, null, null) }
                activity.runOnUiThread {
                    Toast.makeText(
                        activity,
                        "PNG save failed: ${error.message}",
                        Toast.LENGTH_LONG
                    ).show()
                }
                false
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Android-only: white status bar with dark system icons
        window.statusBarColor = android.graphics.Color.WHITE
        window.decorView.systemUiVisibility =
            window.decorView.systemUiVisibility or
            android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR

        val webView = WebView(this)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            useWideViewPort = true
            databaseEnabled = true
            setSupportZoom(true)
            builtInZoomControls = true
            displayZoomControls = false
            allowFileAccess = true
            allowContentAccess = true
            javaScriptCanOpenWindowsAutomatically = true
            mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)

                view?.evaluateJavascript(
                    """
                    (function() {
                        var style = document.getElementById('dekkoAndroidDepartmentSpacing');
                        if (!style) {
                            style = document.createElement('style');
                            style.id = 'dekkoAndroidDepartmentSpacing';
                            document.head.appendChild(style);
                        }
                        style.textContent = `
                            html body #organogramPage,
                            html body #holidayCalendarPage,
                            html body #allEmployeesPage,
                            html body #departmentPage,
                            html body #favoritePage,
                            html body #birthdayPage,
                            html body #detailsPage,
                            html body #loginPage,
                            html body #resetPasswordPage,
                            html body #adminPage,
                            html body #salaryPage,
                            html body #paySlipPage {
                                padding-top: 0 !important;
                                margin-top: 0 !important;
                            }

                            /* Android-only internal Back buttons */
                            html body #headOfficeLayoutBackButton,
                            html body #organogramBackButton,
                            html body #holidayCalendarBackButton,
                            html body #allEmployeesBackButton,
                            html body #departmentBackButton,
                            html body #emailSignatureBackButton,
                            html body #favoriteBackButton,
                            html body #birthdayBackButton,
                            html body #backButton,
                            html body #loginBackButton,
                            html body #resetBackButton,
                            html body #adminBackButton,
                            html body #createEmployeeMenuBackButton,
                            html body [data-create-employee-back],
                            html body #employeePabxListPage > #employeePabxListBackButton,
                            html body #employeePabxListBackButton,
                            html body #salaryBackButton,
                            html body #paySlipPageBackButton,
                            html body #attendanceBackButton {
                                display: none !important;
                            }

                            /* ANDROID ONLY: HOMEPAGE CONTAINER */
                            html.dekko-android-app body #listPage,
                            html.dekko-android-app body #departmentSection,
                            html.dekko-android-app body #welcomeContainer {
                                box-sizing: border-box !important;
                                width: 100% !important;
                                max-width: 600px !important;
                                margin-left: auto !important;
                                margin-right: auto !important;
                            }


                            /* ANDROID ONLY: MOVE WELCOME CONTAINER UP 5PX */
                            html.dekko-android-app body #welcomeContainer {
                                margin-top: -5px !important;
                            }

                            /* ANDROID ONLY: MATCH HOMEPAGE CARDS TO EMPLOYEE CARDS */
                            html.dekko-android-app body #welcomeContainer,
                            html.dekko-android-app body #departmentSection {
                                box-sizing: border-box !important;
                                width: calc(100vw - 12px) !important;
                                max-width: none !important;
                                margin-left: calc((100% - 100vw) / 2 + 6px) !important;
                                margin-right: calc((100% - 100vw) / 2 + 6px) !important;
                                background: #ffffff !important;
                                border: 1px solid #e2e8f0 !important;
                                border-radius: 11px !important;
                                padding: 18px !important;
                                box-shadow: 0 3px 12px rgba(15, 23, 42, 0.07) !important;
                            }
                        `;

                        // ANDROID ONLY: MATCH SIGNATURE MAIN CONTAINER TO ALL EMPLOYEES
                        style.textContent += `
                            html body #emailSignaturePage {
                                box-sizing: border-box !important;
                                width: calc(100% - 6px) !important;
                                max-width: calc(100% - 6px) !important;
                                margin-left: auto !important;
                                margin-right: auto !important;
                                padding-bottom: 20px !important;
                            }
                            html body #emailSignatureFrameWrap,
                            html body #emailSignatureFrame {
                                width: 100% !important;
                                max-width: 100% !important;
                                box-sizing: border-box !important;
                            }
                        `;

                        // ANDROID ONLY: WIDEN EMAIL SIGNATURE EDITOR BY 36PX
                        var signatureFrame = document.getElementById('emailSignatureFrame');
                        if (signatureFrame) {
                            signatureFrame.addEventListener('load', function() {
                                try {
                                    var frameDoc = signatureFrame.contentDocument;
                                    if (!frameDoc || !frameDoc.head) return;

                                    var frameStyle = frameDoc.getElementById('dekkoAndroidSignatureWidth');
                                    if (!frameStyle) {
                                        frameStyle = frameDoc.createElement('style');
                                        frameStyle.id = 'dekkoAndroidSignatureWidth';
                                        frameDoc.head.appendChild(frameStyle);
                                    }

                                    frameStyle.textContent = `
                                        html, body {
                                            width: 100% !important;
                                            max-width: 100% !important;
                                            margin: 0 !important;
                                            padding: 0 !important;
                                            box-sizing: border-box !important;
                                        }
                                        .wrap {
                                            width: 100% !important;
                                            max-width: 100% !important;
                                            margin: 20px auto !important;
                                            padding: 0 18px !important;
                                            box-sizing: border-box !important;
                                        }
                                    `;
                                } catch (error) {
                                    console.warn('Android Signature width adjustment failed:', error);
                                }
                            });
                        }
                    })();
                    """.trimIndent(),
                    null
                )

                // ANDROID ONLY: HIDE ALL IN-PAGE BACK BUTTONS
                view?.evaluateJavascript(
                    """
                    (function() {
                        const selector = [
                            'button[id*="back" i]',
                            'a[id*="back" i]',
                            'input[id*="back" i]',
                            '[role="button"][id*="back" i]',
                            'button[class*="back" i]',
                            'a[class*="back" i]',
                            '[role="button"][class*="back" i]',
                            '[data-create-employee-back]',
                            '[aria-label*="back" i]',
                            '[title*="back" i]'
                        ].join(',');

                        function hideBackButtons() {
                            document.querySelectorAll(selector).forEach(function(el) {
                                el.style.setProperty('display', 'none', 'important');
                            });

                            document.querySelectorAll('button, [role="button"]').forEach(function(el) {
                                if (el.innerText && el.innerText.trim().toLowerCase() === 'back') {
                                    el.style.setProperty('display', 'none', 'important');
                                }
                            });
                        }

                        hideBackButtons();

                        if (!window.__dekkoAndroidBackButtonObserver) {
                            window.__dekkoAndroidBackButtonObserver = new MutationObserver(hideBackButtons);
                            window.__dekkoAndroidBackButtonObserver.observe(
                                document.documentElement,
                                {
                                    childList: true,
                                    subtree: true,
                                    attributes: true,
                                    attributeFilter: ['id', 'class', 'aria-label', 'title']
                                }
                            );
                        }
                    })();
                    """.trimIndent(),
                    null
                )
            }
        }
        webView.webChromeClient = WebChromeClient()
        webView.addJavascriptInterface(PaySlipPdfBridge(this, webView), "AndroidPaySlipPdf")
        webView.addJavascriptInterface(SignaturePngBridge(this), "AndroidSignaturePng")
        webView.addJavascriptInterface(BirthdayExportBridge(this, webView), "AndroidBirthdayExport")
        webView.addJavascriptInterface(EmployeeIdCardPrintBridge(this, webView), "AndroidEmployeeIdCardPrint")
        WebView.setWebContentsDebuggingEnabled(true)

        webView.settings.userAgentString =
            webView.settings.userAgentString + " DekkoEmployeeInfoAndroid"

        onBackPressedDispatcher.addCallback(this, object : androidx.activity.OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    """
                    (function() {
                        const resetPage = document.getElementById('resetPasswordPage');
                        if (resetPage && resetPage.style.display !== 'none') {
                            resetPage.style.display = 'none';
                            const login = document.getElementById('loginPage');
                            if (login) login.style.display = 'block';
                            return true;
                        }

                        const loginPage = document.getElementById('loginPage');
                        if (loginPage && loginPage.style.display !== 'none') {
                            const back = document.getElementById('loginBackButton');
                            if (back) back.click();
                            return true;
                        }

                        const adminPage = document.getElementById('adminPage');
                        if (adminPage && adminPage.style.display !== 'none') {
                            const back = document.getElementById('adminBackButton');
                            if (back) back.click();
                            return true;
                        }

                        // Handle Android Back inside Employee ID Card.
                        const employeeIdCardPage = document.getElementById('employeeIdCardPage');
                        if (employeeIdCardPage && employeeIdCardPage.style.display !== 'none') {
                            const back = document.getElementById('employeeIdCardBackButton');
                            if (back) back.click();
                            return true;
                        }

                        const createEmployeeMenuPage = document.getElementById('createEmployeeMenuPage');
                        if (createEmployeeMenuPage && createEmployeeMenuPage.style.display !== 'none') {
                            const back = document.getElementById('createEmployeeMenuBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        // Handle Android Back inside the E-mail Signature section.
                        const emailSignaturePage = document.getElementById('emailSignaturePage');
                        if (emailSignaturePage && emailSignaturePage.style.display !== 'none') {
                            const signatureFrameWrap = document.getElementById('emailSignatureFrameWrap');
                            if (signatureFrameWrap && signatureFrameWrap.style.display !== 'none') {
                                const backToDivisions = document.getElementById('emailSignatureBackButton');
                                if (backToDivisions) {
                                    backToDivisions.click();
                                    return true;
                                }
                            } else {
                                const backToHome = document.getElementById('emailSignatureBackButton');
                                if (backToHome) {
                                    backToHome.click();
                                    return true;
                                }
                            }
                            return true;
                        }

                        // Handle Android Back inside Head Office Layout.
                        const headOfficeLayoutPage = document.getElementById('headOfficeLayoutPage');
                        if (headOfficeLayoutPage && headOfficeLayoutPage.style.display !== 'none') {
                            const viewer = document.getElementById('headOfficeLayoutViewer');
                            const slots = document.getElementById('headOfficeLayoutSlots');

                            if (viewer && viewer.style.display !== 'none') {
                                const backToSlots = document.getElementById('headOfficeLayoutBackToSlots');
                                if (backToSlots) backToSlots.click();
                                return true;
                            }

                            if (slots && slots.style.display !== 'none') {
                                const backToFloors = document.getElementById('headOfficeLayoutBackToFloors');
                                if (backToFloors) backToFloors.click();
                                return true;
                            }

                            const backToHome = document.getElementById('headOfficeLayoutBackButton');
                            if (backToHome) backToHome.click();
                            return true;
                        }

                        const employeeFeaturePageIds = [
                            'addHeadOfficeEmployeePage',
                            'addFactoryEmployeePage',
                            'employeePhotoUploadPage',
                            'editExistingEmployeePage',
                            'employeePabxListPage'
                        ];

                        for (const pageId of employeeFeaturePageIds) {
                            const page = document.getElementById(pageId);
                            if (page && page.style.display !== 'none') {
                                const back = page.querySelector('[data-create-employee-back]') ||
                                    (pageId === 'employeePabxListPage'
                                        ? document.getElementById('employeePabxListBackButton')
                                        : null);
                                if (back) {
                                    back.click();
                                    return true;
                                }
                            }
                        }

                        if (typeof window.handleAndroidBack === 'function') {
                            return window.handleAndroidBack();
                        }

                        const organogramPage = document.getElementById('organogramPage');
                        if (organogramPage && organogramPage.style.display !== 'none') {
                            const back = document.getElementById('organogramBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        const detailsPage = document.getElementById('detailsPage');
                        const departmentPage = document.getElementById('departmentPage');
                        const listPage = document.getElementById('listPage');
                        const favoritePage = document.getElementById('favoritePage');

                        if (detailsPage && detailsPage.style.display !== 'none') {
                            const back = document.getElementById('backButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        if (departmentPage && departmentPage.style.display !== 'none') {
                            const back = document.getElementById('departmentBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        if (favoritePage && favoritePage.style.display !== 'none') {
                            const back = document.getElementById('favoriteBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        const allEmployeesPage = document.getElementById('allEmployeesPage');
                        if (allEmployeesPage && allEmployeesPage.style.display !== 'none') {
                            const back = document.getElementById('allEmployeesBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        const birthdayPage = document.getElementById('birthdayPage');
                        if (birthdayPage && birthdayPage.style.display !== 'none') {
                            const back = document.getElementById('birthdayBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        const paySlipPage = document.getElementById('paySlipPage');
                        if (paySlipPage && paySlipPage.style.display !== 'none') {
                            const back = document.getElementById('paySlipPageBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        // Handle Android System Back inside Salary Management.
                        const salaryPage = document.getElementById('salaryPage');
                        if (salaryPage && getComputedStyle(salaryPage).display !== 'none') {
                            const summary = document.getElementById('salaryLastMonthSummary');
                            const management = document.getElementById('salaryManagement');
                            const workspace = document.getElementById('salarySourceWorkspace');
                            const picker = document.getElementById('salarySourcePicker');

                            if (summary && getComputedStyle(summary).display !== 'none') {
                                const back = document.getElementById('salarySummaryBackButton');
                                if (back) back.click();
                                return true;
                            }

                            if (workspace && getComputedStyle(workspace).display !== 'none') {
                                const back = document.getElementById('salarySourceBackButton');
                                if (back) back.click();
                                return true;
                            }

                            if (management && getComputedStyle(management).display !== 'none' &&
                                picker && getComputedStyle(picker).display !== 'none') {
                                const back = document.getElementById('salaryBackButton');
                                if (back) back.click();
                                return true;
                            }

                            const back = document.getElementById('salaryBackButton');
                            if (back) back.click();
                            return true;
                        }


                        const holidayCalendarPage = document.getElementById('holidayCalendarPage');
                        if (holidayCalendarPage && holidayCalendarPage.style.display !== 'none') {
                            const back = document.getElementById('holidayCalendarBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }
                        const attendancePage = document.getElementById('attendancePage');
                        if (attendancePage && attendancePage.style.display !== 'none') {
                            const back = document.getElementById('attendanceBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }

                        // Handle Android Back inside User Management.
                        const userManagementPage = document.getElementById('userManagementPage');
                        if (userManagementPage && userManagementPage.style.display !== 'none') {
                            const back = document.getElementById('userManagementBackButton');
                            if (back) {
                                back.click();
                                return true;
                            }
                        }
                        return false;
                    })()
                    """.trimIndent()
                ) { result ->
                    if (result != "true") {
                        finish()
                    }
                }
            }
        })

        val liveUrl = String(byteArrayOf(104,116,116,112,115,58,47,47,104,97,98,105,98,50,50,50,54,54,54,46,103,105,116,104,117,98,46,105,111,47,68,101,107,107,111,95,69,109,112,108,111,121,101,101,95,73,110,102,111,95,86,50,47))
        webView.loadUrl(liveUrl)

        setContentView(webView)
    }
}
