import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const MAIN_ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    if (ctx.userClaims?.id !== MAIN_ADMIN_UID) {
      return Response.json({ error: "Only Main Admin can access private employee data." }, { status: 403 });
    }

    const { data: adminRole, error: adminError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .select("role, is_active")
      .eq("user_id", MAIN_ADMIN_UID)
      .maybeSingle();

    if (adminError || !adminRole || adminRole.role !== "admin" || adminRole.is_active !== true) {
      return Response.json({ error: "Main Admin access is inactive or unauthorized." }, { status: 403 });
    }

    let body: { source?: string; employee_no?: string };

    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const employeeNo = typeof body.employee_no === "string" ? body.employee_no.trim() : "";

    if (!employeeNo || !["headoffice", "factory"].includes(body.source ?? "")) {
      return Response.json({ error: "A valid source and employee_no are required." }, { status: 400 });
    }

    const table = body.source === "factory"
      ? "all_employee_factory"
      : "all_employee_headoffice";

    const { data, error } = await ctx.supabaseAdmin
      .from(table)
      .select("employee_no, employee_name, designation, company, department, phone_official, personal_no, email_official, pabx_number, blood_group, joining_date, birthday_text, date_of_birth, nid, tin_no, bank_name, account_no")
      .eq("employee_no", employeeNo)
      .maybeSingle();

    if (error) {
      return Response.json({ error: "Could not load private employee details." }, { status: 500 });
    }

    if (!data) {
      return Response.json({ error: "Employee record not found." }, { status: 404 });
    }

    return Response.json({ success: true, employee: data });
  }),
};
