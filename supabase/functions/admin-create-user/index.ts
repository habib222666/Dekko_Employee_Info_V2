import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const MAIN_ADMIN_UID = "f0fcbd2e-003e-4fc2-bc2e-51b13c5f0814";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405 });
    }

    const callerId = ctx.userClaims?.id;

    if (callerId !== MAIN_ADMIN_UID) {
      return Response.json({ error: "Only Main Admin can create users." }, { status: 403 });
    }

    const { data: adminRole, error: roleCheckError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .select("role, is_active")
      .eq("user_id", callerId)
      .maybeSingle();

    if (roleCheckError) {
      return Response.json({ error: "Could not verify Main Admin." }, { status: 500 });
    }

    if (!adminRole || adminRole.role !== "admin" || adminRole.is_active !== true) {
      return Response.json({ error: "Main Admin access is inactive or unauthorized." }, { status: 403 });
    }

    let body: {
      email?: string;
      password?: string;
      role?: string;
      permissions?: {
        salary_access?: boolean;
        holiday_access?: boolean;
        organogram_access?: boolean;
        create_employee_access?: boolean;
      };
    };

    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const role = body.role;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Please provide a valid email." }, { status: 400 });
    }

    if (password.length < 8) {
      return Response.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    }

    if (role !== "editor" && role !== "viewer") {
      return Response.json({ error: "Role must be editor or viewer." }, { status: 400 });
    }

    const requested = body.permissions ?? {};
    const permissions = {
      salary_access: requested.salary_access === true,
      holiday_access: requested.holiday_access === true,
      organogram_access: requested.organogram_access !== false,
      create_employee_access: requested.create_employee_access === true,
    };

    const { data: created, error: createError } =
      await ctx.supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (createError || !created.user) {
      return Response.json(
        { error: createError?.message ?? "Could not create user." },
        { status: 400 },
      );
    }

    const newUserId = created.user.id;

    const { error: roleInsertError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .insert({ user_id: newUserId, role, is_active: true });

    if (roleInsertError) {
      await ctx.supabaseAdmin.auth.admin.deleteUser(newUserId);
      return Response.json({ error: "Role save failed. Account creation rolled back." }, { status: 500 });
    }

    const { error: permissionInsertError } = await ctx.supabaseAdmin
      .from("app_user_permissions")
      .insert({ user_id: newUserId, ...permissions });

    if (permissionInsertError) {
      await ctx.supabaseAdmin.auth.admin.deleteUser(newUserId);
      return Response.json({ error: "Permission save failed. Account creation rolled back." }, { status: 500 });
    }

    return Response.json({
      success: true,
      user: {
        id: newUserId,
        email,
        role,
        is_active: true,
        permissions,
      },
    }, { status: 201 });
  }),
};
