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
      return Response.json({ error: "Only Main Admin can manage users." }, { status: 403 });
    }

    const { data: adminRole, error: adminError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .select("role, is_active, auth_ban_managed")
      .eq("user_id", MAIN_ADMIN_UID)
      .maybeSingle();

    if (adminError) {
      console.error("Main Admin role verification database error:", {
        code: adminError.code,
        message: adminError.message,
        details: adminError.details,
        hint: adminError.hint,
      });
      return Response.json({
        error: "Could not verify Main Admin.",
        diagnostic: {
          code: adminError.code,
          message: adminError.message,
          details: adminError.details,
          hint: adminError.hint,
        },
      }, { status: 500 });
    }
    if (!adminRole || adminRole.role !== "admin" || adminRole.is_active !== true) {
      return Response.json({ error: "Main Admin access is inactive or unauthorized." }, { status: 403 });
    }

    let body: {
      action?: string;
      user_id?: string;
      role?: string;
      is_active?: boolean;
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

    if (body.action === "list") {
      const { data: authData, error: authError } =
        await ctx.supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });

      if (authError) {
        return Response.json({ error: "Could not load user accounts." }, { status: 500 });
      }

      const [{ data: roles, error: rolesError }, { data: permissions, error: permissionsError }] =
        await Promise.all([
          ctx.supabaseAdmin.from("app_user_roles")
            .select("user_id, role, is_active, created_at"),
          ctx.supabaseAdmin.from("app_user_permissions")
            .select("user_id, salary_access, holiday_access, organogram_access, create_employee_access"),
        ]);

      if (rolesError || permissionsError) {
        return Response.json({ error: "Could not load roles or permissions." }, { status: 500 });
      }

      const roleMap = new Map((roles ?? []).map(row => [row.user_id, row]));
      const permissionMap = new Map((permissions ?? []).map(row => [row.user_id, row]));

      const users = authData.users
        .filter(user => roleMap.has(user.id))
        .map(user => {
          const role = roleMap.get(user.id)!;
          const permission = permissionMap.get(user.id);

          return {
            id: user.id,
            email: user.email ?? "",
            role: role.role,
            is_active: role.is_active === true,
            created_at: role.created_at,
            permissions: {
              salary_access: permission?.salary_access === true,
              holiday_access: permission?.holiday_access === true,
              organogram_access: permission?.organogram_access === true,
              create_employee_access: permission?.create_employee_access === true,
            },
            is_main_admin: user.id === MAIN_ADMIN_UID,
          };
        });

      return Response.json({ success: true, users });
    }

    if (body.action !== "update") {
      return Response.json({ error: "Action must be list or update." }, { status: 400 });
    }

    const targetId = typeof body.user_id === "string" ? body.user_id.trim() : "";

    if (!targetId) {
      return Response.json({ error: "A valid user_id is required." }, { status: 400 });
    }
    if (targetId === MAIN_ADMIN_UID) {
      return Response.json({ error: "Main Admin account cannot be modified." }, { status: 403 });
    }

    const { data: targetRole, error: targetError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .select("role, is_active, auth_ban_managed")
      .eq("user_id", targetId)
      .maybeSingle();

    if (targetError) {
      return Response.json({ error: "Could not verify target user." }, { status: 500 });
    }
    if (!targetRole || !["editor", "viewer"].includes(targetRole.role)) {
      return Response.json({ error: "Only existing Editor or Viewer accounts can be modified." }, { status: 404 });
    }

    const { data: previousPermissions, error: previousPermissionsError } =
      await ctx.supabaseAdmin
        .from("app_user_permissions")
        .select("salary_access, holiday_access, organogram_access, create_employee_access")
        .eq("user_id", targetId)
        .maybeSingle();

    if (previousPermissionsError) {
      return Response.json({ error: "Could not load existing user permissions." }, { status: 500 });
    }

    const { data: targetAuth, error: authLookupError } =
      await ctx.supabaseAdmin.auth.admin.getUserById(targetId);

    if (authLookupError || !targetAuth.user) {
      return Response.json({ error: "Target Auth account was not found." }, { status: 404 });
    }

    const previousBanUntil = targetAuth.user.banned_until ?? null;
    const wasAuthBanned = previousBanUntil !== null
      && new Date(previousBanUntil).getTime() > Date.now();

    const roleUpdates: {
      role?: string;
      is_active?: boolean;
      auth_ban_managed?: boolean;
      updated_at: string;
    } = { updated_at: new Date().toISOString() };

    if (body.role !== undefined) {
      if (body.role !== "editor" && body.role !== "viewer") {
        return Response.json({ error: "Role must be editor or viewer." }, { status: 400 });
      }
      roleUpdates.role = body.role;
    }

    if (body.is_active !== undefined) {
      if (typeof body.is_active !== "boolean") {
        return Response.json({ error: "is_active must be true or false." }, { status: 400 });
      }
      roleUpdates.is_active = body.is_active;
    }

    let permissionUpdates: Record<string, boolean | string> | null = null;

    if (body.permissions !== undefined) {
      if (!body.permissions || typeof body.permissions !== "object" || Array.isArray(body.permissions)) {
        return Response.json({ error: "permissions must be an object." }, { status: 400 });
      }

      permissionUpdates = {
        salary_access: previousPermissions?.salary_access ?? false,
        holiday_access: previousPermissions?.holiday_access ?? false,
        organogram_access: previousPermissions?.organogram_access ?? true,
        create_employee_access: previousPermissions?.create_employee_access ?? false,
        updated_at: new Date().toISOString(),
      };

      for (const key of ["salary_access", "holiday_access", "organogram_access", "create_employee_access"] as const) {
        const value = body.permissions[key];
        if (value !== undefined) {
          if (typeof value !== "boolean") {
            return Response.json({ error: `${key} must be true or false.` }, { status: 400 });
          }
          permissionUpdates[key] = value;
        }
      }
    }

    const nextActive = roleUpdates.is_active ?? targetRole.is_active;
    const activeChanged = nextActive !== targetRole.is_active;

    const shouldUnbanManagedAccount =
      activeChanged && nextActive === true && targetRole.auth_ban_managed === true;

    const shouldCreateManagedBan =
      activeChanged && nextActive === false && !wasAuthBanned;

    if (activeChanged && nextActive === false) {
      roleUpdates.auth_ban_managed =
        targetRole.auth_ban_managed === true || shouldCreateManagedBan;
    } else if (activeChanged && nextActive === true) {
      roleUpdates.auth_ban_managed = false;
    }

    const { error: roleUpdateError } = await ctx.supabaseAdmin
      .from("app_user_roles")
      .update(roleUpdates)
      .eq("user_id", targetId);

    if (roleUpdateError) {
      console.error("User role/status update database error:", {
        code: roleUpdateError.code,
        message: roleUpdateError.message,
        details: roleUpdateError.details,
        hint: roleUpdateError.hint,
      });
      return Response.json({
        error: "Could not update user role/status.",
        diagnostic: {
          code: roleUpdateError.code,
          message: roleUpdateError.message,
          details: roleUpdateError.details,
          hint: roleUpdateError.hint,
        },
      }, { status: 500 });
    }

    if (permissionUpdates && Object.keys(permissionUpdates).length > 1) {
      const { error } = await ctx.supabaseAdmin
        .from("app_user_permissions")
        .upsert(
          { user_id: targetId, ...permissionUpdates },
          { onConflict: "user_id" },
        );

      if (error) {
        const { error: rollbackError } = await ctx.supabaseAdmin
          .from("app_user_roles")
          .update({
            role: targetRole.role,
            is_active: targetRole.is_active,
            auth_ban_managed: targetRole.auth_ban_managed,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", targetId);

        return Response.json({
          error: rollbackError
            ? "Permission update failed and role/status rollback also failed."
            : "Permission update failed. Previous role/status restored.",
        }, { status: 500 });
      }
    }

    if (shouldCreateManagedBan || shouldUnbanManagedAccount) {
      const { error } = await ctx.supabaseAdmin.auth.admin.updateUserById(targetId, {
        ban_duration: shouldCreateManagedBan ? "876000h" : "none",
      });

      if (error) {
        let permissionRollbackFailed = false;

        if (permissionUpdates && Object.keys(permissionUpdates).length > 1) {
          if (previousPermissions) {
            const { error: permissionRollbackError } = await ctx.supabaseAdmin
              .from("app_user_permissions")
              .update({
                ...previousPermissions,
                updated_at: new Date().toISOString(),
              })
              .eq("user_id", targetId);
            permissionRollbackFailed = !!permissionRollbackError;
          } else {
            const { error: permissionRollbackError } = await ctx.supabaseAdmin
              .from("app_user_permissions")
              .delete()
              .eq("user_id", targetId);
            permissionRollbackFailed = !!permissionRollbackError;
          }
        }

        const { error: roleRollbackError } = await ctx.supabaseAdmin
          .from("app_user_roles")
          .update({
            role: targetRole.role,
            is_active: targetRole.is_active,
            auth_ban_managed: targetRole.auth_ban_managed,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", targetId);

        return Response.json({
          error: roleRollbackError || permissionRollbackFailed
            ? "Auth update failed and one or more database rollback operations also failed."
            : "Auth update failed. Previous role/status and permissions restored.",
        }, { status: 500 });
      }
    }

    const [
      { data: finalRole, error: finalRoleError },
      { data: finalPermissions, error: finalPermissionsError },
    ] = await Promise.all([
      ctx.supabaseAdmin.from("app_user_roles")
        .select("role, is_active").eq("user_id", targetId).single(),
      ctx.supabaseAdmin.from("app_user_permissions")
        .select("salary_access, holiday_access, organogram_access, create_employee_access")
        .eq("user_id", targetId).maybeSingle(),
    ]);

    if (finalRoleError || finalPermissionsError || !finalRole) {
      return Response.json({
        error: "User was updated, but the final account state could not be verified.",
      }, { status: 500 });
    }

    return Response.json({
      success: true,
      user: {
        id: targetId,
        email: targetAuth.user.email ?? "",
        role: finalRole?.role,
        is_active: finalRole?.is_active === true,
        permissions: finalPermissions ?? null,
      },
    });
  }),
};
