import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const MAIN_ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";

const SAFE_FIELDS = [
  "employee_name",
  "designation",
  "company",
  "department",
  "phone_official",
  "email_official",
  "pabx_number",
  "blood_group",
  "joining_date",
  "birthday_text",
];

const PRIVATE_FIELDS = [
  "personal_no",
  "date_of_birth",
  "nid",
  "tin_no",
  "bank_name",
  "account_no",
];

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    const callerId = ctx.userClaims?.id;
    if (!callerId) {
      return Response.json({ error: "Authentication required." }, { status: 401 });
    }

    const { data: callerRole, error: roleError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .select("role, is_active")
      .eq("user_id", callerId)
      .maybeSingle();

    if (roleError) {
      return Response.json({ error: "Could not verify account permissions." }, { status: 500 });
    }

    if (!callerRole || callerRole.is_active !== true) {
      return Response.json({ error: "Account is inactive or unauthorized." }, { status: 403 });
    }

    const isMainAdmin =
      callerId === MAIN_ADMIN_UID && callerRole.role === "admin";

    if (!isMainAdmin && callerRole.role !== "editor") {
      return Response.json({ error: "Only Main Admin or Editor can save employees." }, { status: 403 });
    }

    if (!isMainAdmin) {
      const { data: permission, error: permissionError } = await ctx.supabaseAdmin
        .from("app_user_permissions")
        .select("create_employee_access")
        .eq("user_id", callerId)
        .maybeSingle();

      if (permissionError) {
        return Response.json({ error: "Could not verify Create New Employee permission." }, { status: 500 });
      }

      if (permission?.create_employee_access !== true) {
        return Response.json({ error: "Create New Employee access is disabled." }, { status: 403 });
      }
    }

    let body: {
      action?: string;
      source?: string;
      employee_no?: string;
      employee?: Record<string, unknown>;
    };

    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    if (!["create", "update"].includes(body.action ?? "")) {
      return Response.json({ error: "Action must be create or update." }, { status: 400 });
    }

    if (!["headoffice", "factory"].includes(body.source ?? "")) {
      return Response.json({ error: "A valid employee source is required." }, { status: 400 });
    }

    const employeeNo = typeof body.employee_no === "string"
      ? body.employee_no.trim()
      : "";

    if (!employeeNo || !body.employee || typeof body.employee !== "object" || Array.isArray(body.employee)) {
      return Response.json({ error: "Employee number and employee data are required." }, { status: 400 });
    }

    const input = body.employee;
    const allowedFields = [...SAFE_FIELDS, ...(isMainAdmin ? PRIVATE_FIELDS : [])];
    const unknownFields = Object.keys(input).filter(key => !allowedFields.includes(key));

    if (unknownFields.length > 0) {
      const containsPrivate = unknownFields.some(key => PRIVATE_FIELDS.includes(key));
      return Response.json({
        error: containsPrivate
          ? "Only Main Admin can save private employee fields."
          : "Unsupported employee field supplied.",
      }, { status: 403 });
    }

    const employee: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(input, key)) {
        employee[key] = input[key];
      }
    }

    employee.employee_no = employeeNo;

    if (typeof employee.employee_name !== "string" || !employee.employee_name.trim()) {
      return Response.json({ error: "Employee name is required." }, { status: 400 });
    }

    const table = body.source === "factory"
      ? "all_employee_factory"
      : "all_employee_headoffice";

    const responseFields = isMainAdmin
      ? "*"
      : "employee_no, employee_name, designation, company, department, phone_official, email_official, pabx_number, blood_group, joining_date, birthday_text";

    if (body.action === "create") {
      const { data, error } = await ctx.supabaseAdmin
        .from(table)
        .insert(employee)
        .select(responseFields)
        .single();

      if (error) {
        return Response.json({ error: error.message }, { status: 400 });
      }

      return Response.json({ success: true, employee: data });
    }

    const { data, error } = await ctx.supabaseAdmin
      .from(table)
      .update(employee)
      .eq("employee_no", employeeNo)
      .select(responseFields)
      .maybeSingle();

    if (error) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    if (!data) {
      return Response.json({ error: "Employee record not found." }, { status: 404 });
    }

    return Response.json({ success: true, employee: data });
  }),
};
