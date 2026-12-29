// Сгенерировано из OpenAPI. Не редактировать вручную.
export interface paths {
  "/health/live": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Live */
    get: operations["live_health_live_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/health/ready": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Ready */
    get: operations["ready_health_ready_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/register": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Register */
    post: operations["register_api_v1_auth_register_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/verify-email": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Verify Email */
    post: operations["verify_email_api_v1_auth_verify_email_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/verify-email/resend": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Resend Email Verification */
    post: operations["resend_email_verification_api_v1_auth_verify_email_resend_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/password-reset/request": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Request Password Reset */
    post: operations["request_password_reset_api_v1_auth_password_reset_request_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/password-reset/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Password Reset */
    post: operations["confirm_password_reset_api_v1_auth_password_reset_confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/login": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Login */
    post: operations["login_api_v1_auth_login_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/login/2fa": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Finish Two Factor Login */
    post: operations["finish_two_factor_login_api_v1_auth_login_2fa_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/2fa": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Two Factor Status */
    get: operations["two_factor_status_api_v1_auth_2fa_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/2fa/setup": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Two Factor Setup */
    post: operations["start_two_factor_setup_api_v1_auth_2fa_setup_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/2fa/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Two Factor Setup */
    post: operations["confirm_two_factor_setup_api_v1_auth_2fa_confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/2fa/disable": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Disable Two Factor */
    post: operations["disable_two_factor_api_v1_auth_2fa_disable_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/2fa/backup-codes/regenerate": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Regenerate Backup Codes */
    post: operations["regenerate_backup_codes_api_v1_auth_2fa_backup_codes_regenerate_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/refresh": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Refresh */
    post: operations["refresh_api_v1_auth_refresh_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/impersonation/authorize": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Authorize Impersonation */
    post: operations["authorize_impersonation_api_v1_auth_impersonation_authorize_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/impersonation/users": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Impersonation Targets */
    get: operations["list_impersonation_targets_api_v1_auth_impersonation_users_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/impersonation/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Impersonation */
    post: operations["start_impersonation_api_v1_auth_impersonation_start_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/impersonation/stop": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Stop Impersonation */
    post: operations["stop_impersonation_api_v1_auth_impersonation_stop_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/logout": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Logout */
    post: operations["logout_api_v1_auth_logout_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/me": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Me */
    get: operations["me_api_v1_auth_me_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Me */
    patch: operations["update_me_api_v1_auth_me_patch"];
    trace?: never;
  };
  "/api/v1/auth/me/avatar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Upload Avatar */
    post: operations["upload_avatar_api_v1_auth_me_avatar_post"];
    /** Delete Avatar */
    delete: operations["delete_avatar_api_v1_auth_me_avatar_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/change-password": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Change Password */
    post: operations["change_password_api_v1_auth_change_password_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/sessions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Sessions */
    get: operations["list_sessions_api_v1_auth_sessions_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/sessions/{session_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Revoke Session */
    delete: operations["revoke_session_api_v1_auth_sessions__session_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/auth/sessions/revoke-others": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Revoke Other Sessions */
    post: operations["revoke_other_sessions_api_v1_auth_sessions_revoke_others_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Workspaces */
    get: operations["list_workspaces_api_v1_workspaces_get"];
    put?: never;
    /** Create Workspace */
    post: operations["create_workspace_api_v1_workspaces_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Delete Workspace */
    delete: operations["delete_workspace_api_v1_workspaces__workspace_id__delete"];
    options?: never;
    head?: never;
    /** Rename Workspace */
    patch: operations["rename_workspace_api_v1_workspaces__workspace_id__patch"];
    trace?: never;
  };
  "/api/v1/workspaces/timezones": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Timezones */
    get: operations["list_timezones_api_v1_workspaces_timezones_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/timezone": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Workspace Timezone */
    patch: operations["update_workspace_timezone_api_v1_workspaces__workspace_id__timezone_patch"];
    trace?: never;
  };
  "/api/v1/workspaces/current": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Current Workspace */
    get: operations["current_workspace_api_v1_workspaces_current_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/invitations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Incoming Invitations */
    get: operations["list_incoming_invitations_api_v1_invitations_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/invitations/{token}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Invitation */
    get: operations["get_invitation_api_v1_invitations__token__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/invitations/{token}/accept": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Accept Invitation */
    post: operations["accept_invitation_api_v1_invitations__token__accept_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/invitations/{token}/decline": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Decline Invitation */
    post: operations["decline_invitation_api_v1_invitations__token__decline_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/members": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Workspace People */
    get: operations["list_workspace_people_api_v1_workspaces__workspace_id__members_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/invitations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Create Invitation */
    post: operations["create_invitation_api_v1_workspaces__workspace_id__invitations_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/invitations/{invitation_id}/renew": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Renew Invitation */
    post: operations["renew_invitation_api_v1_workspaces__workspace_id__invitations__invitation_id__renew_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/invitations/{invitation_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Revoke Invitation */
    delete: operations["revoke_invitation_api_v1_workspaces__workspace_id__invitations__invitation_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/members/{user_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Remove Member */
    delete: operations["remove_member_api_v1_workspaces__workspace_id__members__user_id__delete"];
    options?: never;
    head?: never;
    /** Change Member Role */
    patch: operations["change_member_role_api_v1_workspaces__workspace_id__members__user_id__patch"];
    trace?: never;
  };
  "/api/v1/workspaces/{workspace_id}/members/me": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Leave Workspace */
    delete: operations["leave_workspace_api_v1_workspaces__workspace_id__members_me_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/access": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Admin Console Access */
    get: operations["admin_console_access_api_v1_admin_console_access_get"];
    put?: never;
    /** Unlock Admin Console */
    post: operations["unlock_admin_console_api_v1_admin_console_access_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/access/activity": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Admin Console Activity */
    post: operations["admin_console_activity_api_v1_admin_console_access_activity_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/accounts": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Admin Billing Accounts */
    get: operations["admin_billing_accounts_api_v1_admin_console_billing_accounts_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/accounts/{workspace_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Admin Billing Detail */
    get: operations["admin_billing_detail_api_v1_admin_console_billing_accounts__workspace_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/movements": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Admin Billing Movements */
    get: operations["admin_billing_movements_api_v1_admin_console_billing_movements_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/invoices": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Admin Billing Invoices */
    get: operations["admin_billing_invoices_api_v1_admin_console_billing_invoices_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/accounts/{workspace_id}/operations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Admin Billing Operation */
    post: operations["admin_billing_operation_api_v1_admin_console_billing_accounts__workspace_id__operations_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/billing/invoices/{invoice_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Admin Billing Invoice Update */
    post: operations["admin_billing_invoice_update_api_v1_admin_console_billing_invoices__invoice_id__post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Ai Settings */
    get: operations["read_ai_settings_api_v1_admin_console_ai_settings_get"];
    /** Update Ai Settings */
    put: operations["update_ai_settings_api_v1_admin_console_ai_settings_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/models": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Ai Model Catalog */
    get: operations["read_ai_model_catalog_api_v1_admin_console_ai_models_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/models/sync": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Sync Ai Model Catalog */
    post: operations["sync_ai_model_catalog_api_v1_admin_console_ai_models_sync_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/models/{model_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Update Ai Model */
    put: operations["update_ai_model_api_v1_admin_console_ai_models__model_id__put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/model-replacement/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Preview Ai Model Replacement */
    post: operations["preview_ai_model_replacement_api_v1_admin_console_ai_model_replacement_preview_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/admin-console/ai/model-replacement": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Replace Ai Model */
    post: operations["replace_ai_model_api_v1_admin_console_ai_model_replacement_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/test-models": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Test Models */
    get: operations["list_test_models_api_v1_agents_test_models_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Test Sessions */
    get: operations["list_test_sessions_api_v1_agents__agent_id__test_sessions_get"];
    put?: never;
    /** Create Test Session */
    post: operations["create_test_session_api_v1_agents__agent_id__test_sessions_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions/{session_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Test Session */
    get: operations["get_test_session_api_v1_agents__agent_id__test_sessions__session_id__get"];
    put?: never;
    post?: never;
    /** Delete Test Session */
    delete: operations["delete_test_session_api_v1_agents__agent_id__test_sessions__session_id__delete"];
    options?: never;
    head?: never;
    /** Rename Test Session */
    patch: operations["rename_test_session_api_v1_agents__agent_id__test_sessions__session_id__patch"];
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions/{session_id}/configuration": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Test Configuration */
    patch: operations["update_test_configuration_api_v1_agents__agent_id__test_sessions__session_id__configuration_patch"];
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions/{session_id}/messages": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Send Test Message */
    post: operations["send_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions/{session_id}/messages/queued": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Queue Test Message */
    post: operations["queue_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_queued_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-runs/{run_id}/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Observe Test Run */
    get: operations["observe_test_run_api_v1_agents__agent_id__test_runs__run_id__stream_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-sessions/{session_id}/messages/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Stream Test Message */
    post: operations["stream_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_stream_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/test-runs/{run_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Test Run */
    get: operations["get_test_run_api_v1_agents__agent_id__test_runs__run_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/tools": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Agent Tools */
    get: operations["get_agent_tools_api_v1_agents__agent_id__tools_get"];
    /** Update Agent Tools */
    put: operations["update_agent_tools_api_v1_agents__agent_id__tools_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/publication": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Publication */
    get: operations["get_publication_api_v1_agents__agent_id__publication_get"];
    put?: never;
    /** Publish Agent */
    post: operations["publish_agent_api_v1_agents__agent_id__publication_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/connections": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Connections */
    get: operations["get_connections_api_v1_agents__agent_id__connections_get"];
    put?: never;
    /** Connect Agent */
    post: operations["connect_agent_api_v1_agents__agent_id__connections_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/connections/{binding_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Disconnect Agent */
    delete: operations["disconnect_agent_api_v1_agents__agent_id__connections__binding_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/replies": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Replies */
    get: operations["list_replies_api_v1_agents__agent_id__replies_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/replies/{job_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Reply */
    get: operations["get_reply_api_v1_agents__agent_id__replies__job_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/replies/{job_id}/retry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Retry Reply */
    post: operations["retry_reply_api_v1_agents__agent_id__replies__job_id__retry_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/replies/{job_id}/cancel": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Cancel Reply */
    post: operations["cancel_reply_api_v1_agents__agent_id__replies__job_id__cancel_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/replies/{job_id}/classification/retry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Retry Classification */
    post: operations["retry_classification_api_v1_agents__agent_id__replies__job_id__classification_retry_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Tools */
    get: operations["list_tools_api_v1_tools_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/amocrm/connection": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Connection */
    get: operations["read_connection_api_v1_tools_amocrm_connection_get"];
    put?: never;
    post?: never;
    /** Disconnect */
    delete: operations["disconnect_api_v1_tools_amocrm_connection_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/amocrm/pipelines": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Pipelines */
    get: operations["read_pipelines_api_v1_tools_amocrm_pipelines_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/amocrm/oauth/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Oauth */
    post: operations["start_oauth_api_v1_tools_amocrm_oauth_start_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/amocrm/rules/{funnel_id}/{status_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Rule */
    get: operations["get_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__get"];
    /** Put Rule */
    put: operations["put_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__put"];
    post?: never;
    /** Delete Rule */
    delete: operations["delete_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/amocrm/links/{inquiry_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Link */
    get: operations["get_link_api_v1_tools_amocrm_links__inquiry_id__get"];
    /** Put Link */
    put: operations["put_link_api_v1_tools_amocrm_links__inquiry_id__put"];
    post?: never;
    /** Delete Link */
    delete: operations["delete_link_api_v1_tools_amocrm_links__inquiry_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/google-calendar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Connection */
    get: operations["read_connection_api_v1_tools_google_calendar_get"];
    put?: never;
    post?: never;
    /** Disconnect */
    delete: operations["disconnect_api_v1_tools_google_calendar_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/tools/google-calendar/oauth/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Oauth */
    post: operations["start_oauth_api_v1_tools_google_calendar_oauth_start_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Agents */
    get: operations["list_agents_api_v1_agents_get"];
    put?: never;
    /** Create Agent */
    post: operations["create_agent_api_v1_agents_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Agent */
    get: operations["get_agent_api_v1_agents__agent_id__get"];
    put?: never;
    post?: never;
    /** Delete Agent */
    delete: operations["delete_agent_api_v1_agents__agent_id__delete"];
    options?: never;
    head?: never;
    /** Update Agent Flags */
    patch: operations["update_agent_flags_api_v1_agents__agent_id__patch"];
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/details": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Update Agent Details */
    put: operations["update_agent_details_api_v1_agents__agent_id__details_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/reply-settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Reply Settings */
    get: operations["get_reply_settings_api_v1_agents__agent_id__reply_settings_get"];
    /** Update Reply Settings */
    put: operations["update_reply_settings_api_v1_agents__agent_id__reply_settings_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/working-hours": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Working Hours */
    get: operations["get_working_hours_api_v1_agents__agent_id__working_hours_get"];
    /** Update Working Hours */
    put: operations["update_working_hours_api_v1_agents__agent_id__working_hours_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/model-configuration": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Update Model Configuration */
    put: operations["update_model_configuration_api_v1_agents__agent_id__model_configuration_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/variables": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Agent Variables */
    get: operations["list_agent_variables_api_v1_agents__agent_id__variables_get"];
    put?: never;
    /** Create Agent Variable */
    post: operations["create_agent_variable_api_v1_agents__agent_id__variables_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/variables/{variable_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Update Agent Variable */
    put: operations["update_agent_variable_api_v1_agents__agent_id__variables__variable_id__put"];
    post?: never;
    /** Delete Agent Variable */
    delete: operations["delete_agent_variable_api_v1_agents__agent_id__variables__variable_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/prompt-versions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Prompt Versions */
    get: operations["list_prompt_versions_api_v1_agents__agent_id__prompt_versions_get"];
    put?: never;
    /** Create Prompt Version */
    post: operations["create_prompt_version_api_v1_agents__agent_id__prompt_versions_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/agents/{agent_id}/prompt-versions/{version_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Prompt Version */
    get: operations["get_prompt_version_api_v1_agents__agent_id__prompt_versions__version_id__get"];
    /** Update Prompt Version */
    put: operations["update_prompt_version_api_v1_agents__agent_id__prompt_versions__version_id__put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/balance": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Balance */
    get: operations["read_balance_api_v1_billing_balance_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/quote": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Quote */
    get: operations["read_quote_api_v1_billing_quote_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/invoice-requests": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Create Invoice Request */
    post: operations["create_invoice_request_api_v1_billing_invoice_requests_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/payments": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Payments */
    get: operations["list_payments_api_v1_billing_payments_get"];
    put?: never;
    /** Create Payment */
    post: operations["create_payment_api_v1_billing_payments_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/payments/{payment_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Payment */
    get: operations["read_payment_api_v1_billing_payments__payment_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/webhooks/yookassa": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Receive Yookassa */
    post: operations["receive_yookassa_api_v1_billing_webhooks_yookassa_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/billing/webhooks/robokassa": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Receive Robokassa */
    post: operations["receive_robokassa_api_v1_billing_webhooks_robokassa_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/validate": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Validate Channel */
    post: operations["validate_channel_api_v1_channels_validate_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Channels */
    get: operations["list_channels_api_v1_channels_get"];
    put?: never;
    /** Create Channel */
    post: operations["create_channel_api_v1_channels_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/hh/oauth/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Hh Oauth Status */
    get: operations["hh_oauth_status_api_v1_channels_hh_oauth_status_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/hh/oauth/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Hh Oauth */
    post: operations["start_hh_oauth_api_v1_channels_hh_oauth_start_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/hh/oauth/complete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Complete Hh Oauth */
    post: operations["complete_hh_oauth_api_v1_channels_hh_oauth_complete_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/hh/oauth/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Hh Oauth */
    post: operations["confirm_hh_oauth_api_v1_channels_hh_oauth_confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Wazzup Accounts */
    get: operations["list_wazzup_accounts_api_v1_channels_wazzup_accounts_get"];
    put?: never;
    /** Create Wazzup Account */
    post: operations["create_wazzup_account_api_v1_channels_wazzup_accounts_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts/{account_id}/check": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Check Wazzup Account */
    post: operations["check_wazzup_account_api_v1_channels_wazzup_accounts__account_id__check_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts/{account_id}/channels": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Wazzup Channels */
    get: operations["list_wazzup_channels_api_v1_channels_wazzup_accounts__account_id__channels_get"];
    /** Save Wazzup Channels */
    put: operations["save_wazzup_channels_api_v1_channels_wazzup_accounts__account_id__channels_put"];
    /** Add Wazzup Channel */
    post: operations["add_wazzup_channel_api_v1_channels_wazzup_accounts__account_id__channels_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts/{account_id}/api-key": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Replace Wazzup Api Key */
    put: operations["replace_wazzup_api_key_api_v1_channels_wazzup_accounts__account_id__api_key_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts/{account_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Delete Wazzup Account */
    delete: operations["delete_wazzup_account_api_v1_channels_wazzup_accounts__account_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/wazzup/accounts/{account_id}/webhook": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Install Wazzup Webhook */
    put: operations["install_wazzup_webhook_api_v1_channels_wazzup_accounts__account_id__webhook_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/telegram-premium/requests": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Create Telegram Premium Request */
    post: operations["create_telegram_premium_request_api_v1_channels_telegram_premium_requests_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/telegram-premium/requests/{request_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Telegram Premium Request */
    get: operations["get_telegram_premium_request_api_v1_channels_telegram_premium_requests__request_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/telegram-premium/requests/{request_id}/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Telegram Premium Request */
    post: operations["confirm_telegram_premium_request_api_v1_channels_telegram_premium_requests__request_id__confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/instagram/oauth/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Instagram Oauth */
    post: operations["start_instagram_oauth_api_v1_channels_instagram_oauth_start_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/instagram/oauth/attempts/{attempt_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Instagram Oauth Attempt */
    get: operations["get_instagram_oauth_attempt_api_v1_channels_instagram_oauth_attempts__attempt_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/instagram/oauth/attempts/{attempt_id}/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Instagram Oauth Attempt */
    post: operations["confirm_instagram_oauth_attempt_api_v1_channels_instagram_oauth_attempts__attempt_id__confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Channel */
    get: operations["get_channel_api_v1_channels__channel_id__get"];
    put?: never;
    post?: never;
    /** Delete Channel */
    delete: operations["delete_channel_api_v1_channels__channel_id__delete"];
    options?: never;
    head?: never;
    /** Update Channel */
    patch: operations["update_channel_api_v1_channels__channel_id__patch"];
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Channel Events */
    get: operations["list_channel_events_api_v1_channels__channel_id__events_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/events/{event_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Channel Event */
    get: operations["get_channel_event_api_v1_channels__channel_id__events__event_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/check": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Check Channel */
    post: operations["check_channel_api_v1_channels__channel_id__check_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/refresh": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Refresh Channel */
    post: operations["refresh_channel_api_v1_channels__channel_id__refresh_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/disconnect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Disconnect Channel */
    post: operations["disconnect_channel_api_v1_channels__channel_id__disconnect_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/reconnect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Reconnect Channel */
    post: operations["reconnect_channel_api_v1_channels__channel_id__reconnect_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/channels/{channel_id}/wazzup/reconnect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Reconnect Wazzup Channel */
    post: operations["reconnect_wazzup_channel_api_v1_channels__channel_id__wazzup_reconnect_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/contacts": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Contacts */
    get: operations["list_contacts_api_v1_contacts_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/contacts/{contact_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Contact */
    get: operations["get_contact_api_v1_contacts__contact_id__get"];
    put?: never;
    post?: never;
    /** Delete Contact */
    delete: operations["delete_contact_api_v1_contacts__contact_id__delete"];
    options?: never;
    head?: never;
    /** Update Contact */
    patch: operations["update_contact_api_v1_contacts__contact_id__patch"];
    trace?: never;
  };
  "/api/v1/funnels": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Funnels */
    get: operations["list_funnels_api_v1_funnels_get"];
    put?: never;
    /** Create Funnel */
    post: operations["create_funnel_api_v1_funnels_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Funnel */
    get: operations["get_funnel_api_v1_funnels__funnel_id__get"];
    put?: never;
    post?: never;
    /** Delete Funnel */
    delete: operations["delete_funnel_api_v1_funnels__funnel_id__delete"];
    options?: never;
    head?: never;
    /** Update Funnel */
    patch: operations["update_funnel_api_v1_funnels__funnel_id__patch"];
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses/{status_id}/follow-up": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Status Follow Up */
    get: operations["get_status_follow_up_api_v1_funnels__funnel_id__statuses__status_id__follow_up_get"];
    /** Save Status Follow Up */
    put: operations["save_status_follow_up_api_v1_funnels__funnel_id__statuses__status_id__follow_up_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/deletion-impact": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Funnel Deletion Impact */
    get: operations["get_funnel_deletion_impact_api_v1_funnels__funnel_id__deletion_impact_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Add Status */
    post: operations["add_status_api_v1_funnels__funnel_id__statuses_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses/{status_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Delete Status */
    delete: operations["delete_status_api_v1_funnels__funnel_id__statuses__status_id__delete"];
    options?: never;
    head?: never;
    /** Update Status */
    patch: operations["update_status_api_v1_funnels__funnel_id__statuses__status_id__patch"];
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses/{status_id}/handoff": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Status Handoff */
    get: operations["get_status_handoff_api_v1_funnels__funnel_id__statuses__status_id__handoff_get"];
    /** Save Status Handoff */
    put: operations["save_status_handoff_api_v1_funnels__funnel_id__statuses__status_id__handoff_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses/order": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /** Reorder Statuses */
    put: operations["reorder_statuses_api_v1_funnels__funnel_id__statuses_order_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/funnels/{funnel_id}/statuses/{status_id}/make-entry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Make Entry */
    post: operations["make_entry_api_v1_funnels__funnel_id__statuses__status_id__make_entry_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/inquiries": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Inquiries */
    get: operations["list_inquiries_api_v1_inquiries_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/inquiries/{inquiry_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Inquiry */
    get: operations["get_inquiry_api_v1_inquiries__inquiry_id__get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/inquiries/{inquiry_id}/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Inquiry Status */
    patch: operations["update_inquiry_status_api_v1_inquiries__inquiry_id__status_patch"];
    trace?: never;
  };
  "/api/v1/inquiries/{inquiry_id}/state": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Inquiry State */
    patch: operations["update_inquiry_state_api_v1_inquiries__inquiry_id__state_patch"];
    trace?: never;
  };
  "/api/v1/conversations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Conversations */
    get: operations["list_conversations_api_v1_conversations_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/unread-count": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Unread Conversation Messages */
    get: operations["unread_conversation_messages_api_v1_conversations_unread_count_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/notification-settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Conversation Notification Settings */
    get: operations["list_conversation_notification_settings_api_v1_conversations_notification_settings_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Stream Conversations */
    get: operations["stream_conversations_api_v1_conversations_stream_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Conversation */
    get: operations["get_conversation_api_v1_conversations__conversation_id__get"];
    put?: never;
    post?: never;
    /** Remove Conversation */
    delete: operations["remove_conversation_api_v1_conversations__conversation_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/agent": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Conversation Agent */
    get: operations["get_conversation_agent_api_v1_conversations__conversation_id__agent_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Patch Conversation Agent */
    patch: operations["patch_conversation_agent_api_v1_conversations__conversation_id__agent_patch"];
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/notification-settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Patch Conversation Notification Settings */
    patch: operations["patch_conversation_notification_settings_api_v1_conversations__conversation_id__notification_settings_patch"];
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Messages */
    get: operations["list_messages_api_v1_conversations__conversation_id__messages_get"];
    put?: never;
    /** Send Message */
    post: operations["send_message_api_v1_conversations__conversation_id__messages_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/{message_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Message */
    get: operations["get_message_api_v1_conversations__conversation_id__messages__message_id__get"];
    put?: never;
    post?: never;
    /** Cancel Failed Message */
    delete: operations["cancel_failed_message_api_v1_conversations__conversation_id__messages__message_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/{message_id}/revisions": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Message Revisions */
    get: operations["get_message_revisions_api_v1_conversations__conversation_id__messages__message_id__revisions_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/{message_id}/author": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Get Message Author */
    get: operations["get_message_author_api_v1_conversations__conversation_id__messages__message_id__author_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/photo": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Send Photo */
    post: operations["send_photo_api_v1_conversations__conversation_id__messages_photo_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/file": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Send File */
    post: operations["send_file_api_v1_conversations__conversation_id__messages_file_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/media": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Send Media */
    post: operations["send_media_api_v1_conversations__conversation_id__messages_media_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/messages/{message_id}/retry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Retry Failed Message */
    post: operations["retry_failed_message_api_v1_conversations__conversation_id__messages__message_id__retry_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/failed-messages": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Failed Messages */
    get: operations["list_failed_messages_api_v1_conversations__conversation_id__failed_messages_get"];
    put?: never;
    post?: never;
    /** Cancel All Failed Messages */
    delete: operations["cancel_all_failed_messages_api_v1_conversations__conversation_id__failed_messages_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/conversations/{conversation_id}/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Mark Messages Read */
    post: operations["mark_messages_read_api_v1_conversations__conversation_id__read_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/settings": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Notification Settings */
    get: operations["read_notification_settings_api_v1_notifications_settings_get"];
    /** Update Notification Settings */
    put: operations["update_notification_settings_api_v1_notifications_settings_put"];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/settings/telegram/link": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Create Notification Telegram Link */
    post: operations["create_notification_telegram_link_api_v1_notifications_settings_telegram_link_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/settings/telegram/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Confirm Notification Telegram Link */
    post: operations["confirm_notification_telegram_link_api_v1_notifications_settings_telegram_confirm_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/settings/telegram": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Disconnect Notification Telegram */
    delete: operations["disconnect_notification_telegram_api_v1_notifications_settings_telegram_delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Notifications */
    get: operations["list_notifications_api_v1_notifications_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/unread-count": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Unread Count */
    get: operations["unread_count_api_v1_notifications_unread_count_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Stream Notifications */
    get: operations["stream_notifications_api_v1_notifications_stream_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Mark Selected Read */
    patch: operations["mark_selected_read_api_v1_notifications_read_patch"];
    trace?: never;
  };
  "/api/v1/notifications/bulk-delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Delete Selected */
    post: operations["delete_selected_api_v1_notifications_bulk_delete_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notifications/{notification_id}/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Mark Read */
    patch: operations["mark_read_api_v1_notifications__notification_id__read_patch"];
    trace?: never;
  };
  "/api/v1/notifications/{notification_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Delete Notification */
    delete: operations["delete_notification_api_v1_notifications__notification_id__delete"];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notes": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List Notes */
    get: operations["list_notes_api_v1_notes_get"];
    put?: never;
    /** Create Note */
    post: operations["create_note_api_v1_notes_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/notes/{note_id}": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /** Delete Note */
    delete: operations["delete_note_api_v1_notes__note_id__delete"];
    options?: never;
    head?: never;
    /** Update Note */
    patch: operations["update_note_api_v1_notes__note_id__patch"];
    trace?: never;
  };
  "/api/v1/onboarding/current": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Read Current */
    get: operations["read_current_api_v1_onboarding_current_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/onboarding": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Start Onboarding */
    post: operations["start_onboarding_api_v1_onboarding_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/onboarding/{onboarding_id}/source": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Update Source */
    patch: operations["update_source_api_v1_onboarding__onboarding_id__source_patch"];
    trace?: never;
  };
  "/api/v1/onboarding/{onboarding_id}/business": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /** Save Business */
    patch: operations["save_business_api_v1_onboarding__onboarding_id__business_patch"];
    trace?: never;
  };
  "/api/v1/onboarding/{onboarding_id}/complete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Complete Onboarding */
    post: operations["complete_onboarding_api_v1_onboarding__onboarding_id__complete_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/onboarding/cancel": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** Cancel Onboarding */
    post: operations["cancel_onboarding_api_v1_onboarding_cancel_post"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/state": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Current Change State */
    get: operations["current_change_state_api_v1_events_state_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/api/v1/events/stream": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** Stream Changes */
    get: operations["stream_changes_api_v1_events_stream_get"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}
export type webhooks = Record<string, never>;
export interface components {
  schemas: {
    /** AISettingsRead */
    AISettingsRead: {
      /** Revision */
      revision: number;
      /** Catalog Updated At */
      catalog_updated_at: string | null;
      agent_defaults: components["schemas"]["AgentDefaults"];
      judge: components["schemas"]["JudgeSettings"];
    };
    /** AISettingsUpdate */
    AISettingsUpdate: {
      /** Expected Revision */
      expected_revision: number;
      agent_defaults: components["schemas"]["AgentDefaults"];
      judge: components["schemas"]["JudgeSettings"];
    };
    /** AdminBillingAccount */
    AdminBillingAccount: {
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Name */
      name: string;
      /** Owner Email */
      owner_email: string;
      /** Timezone */
      timezone: string;
      /** Contacts Balance */
      contacts_balance: number;
      /** Period Contacts Granted */
      period_contacts_granted: number;
      /** Contacts Expires At */
      contacts_expires_at: string | null;
      /**
       * Status
       * @enum {string}
       */
      status: "active" | "trial" | "expired" | "depleted" | "empty";
      /** Matching Members */
      matching_members: components["schemas"]["AdminBillingMember"][];
      /** Matching Member Count */
      matching_member_count: number;
    };
    /** AdminBillingDetail */
    AdminBillingDetail: {
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Name */
      name: string;
      /** Owner Email */
      owner_email: string;
      /** Timezone */
      timezone: string;
      /** Contacts Balance */
      contacts_balance: number;
      /** Period Contacts Granted */
      period_contacts_granted: number;
      /** Contacts Expires At */
      contacts_expires_at: string | null;
      /**
       * Status
       * @enum {string}
       */
      status: "active" | "trial" | "expired" | "depleted" | "empty";
      /** Members */
      members: components["schemas"]["AdminBillingMember"][];
      /** Revision */
      revision: string;
      /** Reserved */
      reserved: number;
      /** Total Granted */
      total_granted: number;
      /** Total Spent */
      total_spent: number;
      /** Total Expired */
      total_expired: number;
      /** Restorations */
      restorations: components["schemas"]["AdminBillingExpiration"][];
    };
    /** AdminBillingExpiration */
    AdminBillingExpiration: {
      /** Id */
      id: string;
      /** Contacts */
      contacts: number;
      /**
       * Expired At
       * Format: date-time
       */
      expired_at: string;
    };
    /** AdminBillingInvoice */
    AdminBillingInvoice: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Workspace Name */
      workspace_name: string;
      /** Email */
      email: string;
      /** Phone */
      phone: string;
      /** Telegram */
      telegram: string | null;
      /** Contacts */
      contacts: number;
      /** Duration Days */
      duration_days: number;
      /** Amount Kopecks */
      amount_kopecks: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Status
       * @enum {string}
       */
      status: "new" | "issued" | "paid" | "canceled";
      /** Invoice Number */
      invoice_number: string | null;
      /** Issued At */
      issued_at: string | null;
      /** Issued Contacts */
      issued_contacts: number | null;
      /** Issued Duration Days */
      issued_duration_days: number | null;
      /** Issued Amount Kopecks */
      issued_amount_kopecks: number | null;
      /** Issued Note */
      issued_note: string | null;
      /** Paid At */
      paid_at: string | null;
      /** Paid Contacts */
      paid_contacts: number | null;
      /** Paid Duration Days */
      paid_duration_days: number | null;
      /** Paid Amount Kopecks */
      paid_amount_kopecks: number | null;
      /** Paid Note */
      paid_note: string | null;
    };
    /** AdminBillingInvoiceUpdate */
    AdminBillingInvoiceUpdate: {
      /**
       * Status
       * @enum {string}
       */
      status: "issued" | "canceled";
      /**
       * Expected Status
       * @default new
       * @enum {string}
       */
      expected_status: "new" | "issued";
      /** Invoice Number */
      invoice_number?: string | null;
      /** Contacts */
      contacts?: number | null;
      /** Duration Days */
      duration_days?: number | null;
      /** Amount Kopecks */
      amount_kopecks?: number | null;
      /** Note */
      note?: string | null;
    };
    /** AdminBillingMember */
    AdminBillingMember: {
      /** Email */
      email: string;
      /**
       * Role
       * @enum {string}
       */
      role: "owner" | "admin" | "manager" | "reader";
    };
    /** AdminBillingMovement */
    AdminBillingMovement: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Workspace Name */
      workspace_name: string;
      /**
       * Kind
       * @enum {string}
       */
      kind:
        | "purchase"
        | "trial"
        | "manual_grant"
        | "manual_debit"
        | "expiration"
        | "restoration"
        | "change_expiry"
        | "charge";
      /** Contacts Delta */
      contacts_delta: number;
      /** Balance After */
      balance_after: number;
      /** Expires At Before */
      expires_at_before: string | null;
      /**
       * Expires At After
       * Format: date-time
       */
      expires_at_after: string;
      /**
       * Effective At
       * Format: date-time
       */
      effective_at: string;
      /** Actor Email */
      actor_email: string | null;
      /** Reason */
      reason: string | null;
      /** Invoice Number */
      invoice_number: string | null;
      /** Amount Kopecks */
      amount_kopecks: number | null;
      /** Paid At */
      paid_at: string | null;
      /** Duration Days */
      duration_days: number | null;
    };
    /** AdminBillingOperation */
    AdminBillingOperation: {
      /**
       * Request Id
       * Format: uuid
       */
      request_id: string;
      /** Revision */
      revision: string;
      /**
       * Action
       * @enum {string}
       */
      action: "grant" | "debit" | "expiry" | "restore" | "payment";
      /** Reason */
      reason: string;
      /** Contacts */
      contacts?: number | null;
      /** Expires At */
      expires_at?: string | null;
      /** Duration Days */
      duration_days?: number | null;
      /** Expiration Id */
      expiration_id?: string | null;
      /** Invoice Id */
      invoice_id?: string | null;
      /** Expected Invoice Status */
      expected_invoice_status?: ("new" | "issued") | null;
      /** Invoice Number */
      invoice_number?: string | null;
      /** Amount Kopecks */
      amount_kopecks?: number | null;
      /** Paid At */
      paid_at?: string | null;
    };
    /** AdminBillingResult */
    AdminBillingResult: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
    };
    /** AdminConsoleAccessRequest */
    AdminConsoleAccessRequest: {
      /**
       * Current Password
       * Format: password
       */
      current_password: string;
    };
    /** AdminConsoleAccessResponse */
    AdminConsoleAccessResponse: {
      /** Unlocked */
      unlocked: boolean;
      /** Expires At */
      expires_at: string | null;
    };
    /** AdminConsoleActivityRequest */
    AdminConsoleActivityRequest: {
      /** Idle For Ms */
      idle_for_ms: number;
    };
    /** AgentConnectRequest */
    AgentConnectRequest: {
      /**
       * Channel Id
       * Format: uuid
       */
      channel_id: string;
    };
    /** AgentConnectionRead */
    AgentConnectionRead: {
      /**
       * Channel Id
       * Format: uuid
       */
      channel_id: string;
      /** Name */
      name: string;
      /** Provider */
      provider: string;
      /** Status */
      status: string;
      /** Binding Id */
      binding_id: string | null;
      /** Agent Id */
      agent_id: string | null;
      /** Agent Name */
      agent_name: string | null;
    };
    /** AgentConnectionsRead */
    AgentConnectionsRead: {
      /** Channels */
      channels: components["schemas"]["AgentConnectionRead"][];
      publication: components["schemas"]["AgentPublicationRead"] | null;
      /** Worker Online */
      worker_online: boolean;
      /** Worker Last Seen At */
      worker_last_seen_at: string | null;
    };
    /** AgentCreate */
    AgentCreate: {
      /** Name */
      name: string;
      /**
       * Description
       * @default
       */
      description: string;
      /** Model Id */
      model_id?: string | null;
    };
    /** AgentDefaults */
    AgentDefaults: {
      /**
       * Default Model Id
       * @default google/gemini-3.5-flash-lite
       */
      default_model_id: string;
      /**
       * Default System Prompt
       * @default Будь полезным, вежливым и точным помощником. Отвечай на вопросы пользователя по существу.
       */
      default_system_prompt: string;
      /**
       * History Messages
       * @default 100
       */
      history_messages: number;
    };
    /** AgentDeliveryDetail */
    AgentDeliveryDetail: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Channel Id
       * Format: uuid
       */
      channel_id: string;
      /**
       * Conversation Id
       * Format: uuid
       */
      conversation_id: string;
      /**
       * Source Message Id
       * Format: uuid
       */
      source_message_id: string;
      /** Source Message Ids */
      source_message_ids: string[];
      /** Source Message Count */
      source_message_count: number;
      /** Source Text */
      source_text: string;
      /** Contact Name */
      contact_name: string | null;
      /** Publication Number */
      publication_number: number;
      /**
       * Status
       * @enum {string}
       */
      status:
        | "pending"
        | "generating"
        | "ready"
        | "sending"
        | "retry"
        | "failed"
        | "uncertain"
        | "completed"
        | "cancelled";
      /** Attempt Count */
      attempt_count: number;
      /** Last Error Code */
      last_error_code: string | null;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Is Buffering */
      is_buffering: boolean;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Completed At */
      completed_at: string | null;
      /** Outgoing Message Ids */
      outgoing_message_ids: string[];
      /** Classification Status */
      classification_status?:
        | ("pending" | "running" | "retry" | "completed" | "skipped" | "failed")
        | null;
      /** Source Messages */
      source_messages: components["schemas"]["AgentDeliverySourceRead"][];
      /** Answer */
      answer: string | null;
      /** Runs */
      runs: components["schemas"]["AgentRunRead"][];
      classification?:
        components["schemas"]["InquiryClassificationRead"] | null;
    };
    /** AgentDeliveryPage */
    AgentDeliveryPage: {
      /** Items */
      items: components["schemas"]["AgentDeliveryRead"][];
      /** Next Cursor */
      next_cursor: string | null;
      /** Attention Count */
      attention_count: number;
    };
    /** AgentDeliveryRead */
    AgentDeliveryRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Channel Id
       * Format: uuid
       */
      channel_id: string;
      /**
       * Conversation Id
       * Format: uuid
       */
      conversation_id: string;
      /**
       * Source Message Id
       * Format: uuid
       */
      source_message_id: string;
      /** Source Message Ids */
      source_message_ids: string[];
      /** Source Message Count */
      source_message_count: number;
      /** Source Text */
      source_text: string;
      /** Contact Name */
      contact_name: string | null;
      /** Publication Number */
      publication_number: number;
      /**
       * Status
       * @enum {string}
       */
      status:
        | "pending"
        | "generating"
        | "ready"
        | "sending"
        | "retry"
        | "failed"
        | "uncertain"
        | "completed"
        | "cancelled";
      /** Attempt Count */
      attempt_count: number;
      /** Last Error Code */
      last_error_code: string | null;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Is Buffering */
      is_buffering: boolean;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Completed At */
      completed_at: string | null;
      /** Outgoing Message Ids */
      outgoing_message_ids: string[];
      /** Classification Status */
      classification_status?:
        | ("pending" | "running" | "retry" | "completed" | "skipped" | "failed")
        | null;
    };
    /** AgentDeliveryRetry */
    AgentDeliveryRetry: {
      /**
       * Acknowledge Duplicate Risk
       * @default false
       */
      acknowledge_duplicate_risk: boolean;
      /**
       * Use Current Publication
       * @default false
       */
      use_current_publication: boolean;
    };
    /** AgentDeliverySourceRead */
    AgentDeliverySourceRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Text */
      text: string;
    };
    /** AgentDetailsUpdate */
    AgentDetailsUpdate: {
      /** Name */
      name: string;
      /**
       * Description
       * @default
       */
      description: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** AgentFlagsUpdate */
    AgentFlagsUpdate: {
      /** Is Active */
      is_active?: boolean | null;
      /** Is Pinned */
      is_pinned?: boolean | null;
    };
    /** AgentPublicationRead */
    AgentPublicationRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Number */
      number: number;
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Prompt Version Number */
      prompt_version_number: number;
      /** Prompt Revision */
      prompt_revision: number;
      /** Prompt Template */
      prompt_template: string;
      /** Prompt Content */
      prompt_content: string;
      /** Variables */
      variables: {
        [key: string]: string;
      };
      /** Model Id */
      model_id: string;
      /** Model Label */
      model_label?: string | null;
      /** Model Provider */
      model_provider?: string | null;
      model_parameters: components["schemas"]["ModelParameters"];
      /** Effective Model Id */
      effective_model_id?: string | null;
      /** Tool Configuration */
      tool_configuration: components["schemas"]["ToolSelection"][];
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** AgentPublishRequest */
    AgentPublishRequest: {
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Expected Prompt Revision */
      expected_prompt_revision: number;
      /** Expected Model Revision */
      expected_model_revision: number;
      /** Expected Tools Revision */
      expected_tools_revision: number;
      /** Expected Variable Revisions */
      expected_variable_revisions: {
        [key: string]: number;
      };
      /** Expected Publication Number */
      expected_publication_number: number;
    };
    /** AgentRead */
    AgentRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Name */
      name: string;
      /** Description */
      description: string;
      /** Details Revision */
      details_revision: number;
      /** Model Id */
      model_id: string;
      /** Model Label */
      model_label?: string | null;
      /** Model Provider */
      model_provider?: string | null;
      model_parameters: components["schemas"]["ModelParameters"];
      /** Model Config Revision */
      model_config_revision: number;
      /** Is Active */
      is_active: boolean;
      /** Is Pinned */
      is_pinned: boolean;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
    };
    /** AgentReplySettingsRead */
    AgentReplySettingsRead: {
      /** Message Buffering Enabled */
      message_buffering_enabled: boolean;
      /** Buffering Wait Seconds */
      buffering_wait_seconds: number;
      /**
       * Buffering Max Seconds
       * @description 0 means no total waiting limit; otherwise whole minutes (60–900 seconds).
       */
      buffering_max_seconds: number;
      /** Revision */
      revision: number;
    };
    /** AgentReplySettingsUpdate */
    AgentReplySettingsUpdate: {
      /** Message Buffering Enabled */
      message_buffering_enabled: boolean;
      /** Buffering Wait Seconds */
      buffering_wait_seconds: number;
      /**
       * Buffering Max Seconds
       * @description 0 means no total waiting limit; otherwise whole minutes (60–900 seconds).
       */
      buffering_max_seconds: number;
      /** Expected Revision */
      expected_revision: number;
    };
    /** AgentRunRead */
    AgentRunRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Status
       * @enum {string}
       */
      status: "buffering" | "running" | "completed" | "failed";
      /** Buffering Until */
      buffering_until?: string | null;
      /** Error Code */
      error_code: string | null;
      /** Model Id */
      model_id: string;
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Prompt Version Number */
      prompt_version_number: number;
      /** Prompt Revision */
      prompt_revision: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Completed At */
      completed_at: string | null;
      /** Prompt Content */
      prompt_content: string;
      /** Prompt Template */
      prompt_template: string;
      /** Variables */
      variables: {
        [key: string]: string;
      };
      model_parameters: components["schemas"]["ModelParameters"];
      /** Request Messages */
      request_messages: {
        [key: string]: string;
      }[];
      /** Prompt Tokens */
      prompt_tokens: number | null;
      /** Completion Tokens */
      completion_tokens: number | null;
      /** Steps */
      steps: components["schemas"]["AgentRunStepRead"][];
      time_context: components["schemas"]["TimeContextRead"] | null;
      /** Tool Configuration */
      tool_configuration: components["schemas"]["ToolSelection"][] | null;
    };
    /** AgentRunStepRead */
    AgentRunStepRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Step Index */
      step_index: number;
      /** Kind */
      kind: string;
      /** Status */
      status: string;
      /** Details */
      details: {
        [key: string]: unknown;
      };
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** AgentRunSummary */
    AgentRunSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Status
       * @enum {string}
       */
      status: "buffering" | "running" | "completed" | "failed";
      /** Buffering Until */
      buffering_until?: string | null;
      /** Error Code */
      error_code: string | null;
      /** Model Id */
      model_id: string;
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Prompt Version Number */
      prompt_version_number: number;
      /** Prompt Revision */
      prompt_revision: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Completed At */
      completed_at: string | null;
    };
    /**
     * AgentSpecification
     * @enum {string}
     */
    AgentSpecification:
      "bid_collector" | "booking" | "seller" | "consultant" | "estimator";
    /** AgentTimelineEvent */
    AgentTimelineEvent: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "agent.added" | "agent.paused" | "agent.removed" | "agent.resumed";
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Agent Name */
      agent_name: string;
      /**
       * Actor Kind
       * @enum {string}
       */
      actor_kind: "system" | "operator" | "agent";
      /** Actor Name */
      actor_name?: string | null;
    };
    /** AgentToolsRead */
    AgentToolsRead: {
      /** Revision */
      revision: number;
      /** Tools */
      tools: components["schemas"]["ToolSelection"][];
    };
    /** AgentToolsUpdate */
    AgentToolsUpdate: {
      /** Expected Revision */
      expected_revision: number;
      /** Tools */
      tools: components["schemas"]["ToolSelection"][];
    };
    /** AgentVariableCreate */
    AgentVariableCreate: {
      /** Name */
      name: string;
      /** Value */
      value: string;
    };
    /** AgentVariableRead */
    AgentVariableRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Name */
      name: string;
      /** Value */
      value: string;
      /** Revision */
      revision: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
    };
    /** AgentVariableUpdate */
    AgentVariableUpdate: {
      /** Name */
      name: string;
      /** Value */
      value: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** AgentWorkingHoursRead */
    AgentWorkingHoursRead: {
      /** Timezone */
      timezone?: string | null;
      /** Weekly Schedule */
      weekly_schedule?: components["schemas"]["WeeklyWorkingDay"][];
      /** Special Dates */
      special_dates?: components["schemas"]["SpecialWorkingDates"][];
      /** Workspace Timezone */
      workspace_timezone: string;
      /** Effective Timezone */
      effective_timezone: string;
      /** Revision */
      revision: number;
    };
    /** AgentWorkingHoursUpdate */
    AgentWorkingHoursUpdate: {
      /** Timezone */
      timezone?: string | null;
      /** Weekly Schedule */
      weekly_schedule?: components["schemas"]["WeeklyWorkingDay"][];
      /** Special Dates */
      special_dates?: components["schemas"]["SpecialWorkingDates"][];
      /** Expected Revision */
      expected_revision: number;
    };
    /** AmoCRMAccountRead */
    AmoCRMAccountRead: {
      /** Id */
      id: number;
      /** Name */
      name: string;
      /** Subdomain */
      subdomain: string;
    };
    /** AmoCRMConnectionRead */
    AmoCRMConnectionRead: {
      /** Configured */
      configured: boolean;
      account?: components["schemas"]["AmoCRMAccountRead"] | null;
      /**
       * Reconnect Required
       * @default false
       */
      reconnect_required: boolean;
    };
    /** AmoCRMLeadRead */
    AmoCRMLeadRead: {
      /** Lead Id */
      lead_id: number;
      /** Url */
      url: string;
      /** Last Delivery Status */
      last_delivery_status: ("pending" | "sent" | "failed") | null;
    };
    /** AmoCRMLeadTarget */
    AmoCRMLeadTarget: {
      /** Lead Id */
      lead_id: number;
    };
    /** AmoCRMLinkRead */
    AmoCRMLinkRead: {
      link: components["schemas"]["AmoCRMLeadRead"] | null;
      /** Creation Status */
      creation_status?: ("pending" | "failed" | "uncertain") | null;
    };
    /** AmoCRMOAuthStartRead */
    AmoCRMOAuthStartRead: {
      /** State */
      state: string;
      /** Redirect Uri */
      redirect_uri: string;
      /** Secrets Uri */
      secrets_uri: string;
    };
    /** AmoCRMPipelineRead */
    AmoCRMPipelineRead: {
      /** Id */
      id: number;
      /** Name */
      name: string;
      /** Statuses */
      statuses: components["schemas"]["AmoCRMStatusRead"][];
    };
    /** AmoCRMPipelinesRead */
    AmoCRMPipelinesRead: {
      /** Pipelines */
      pipelines: components["schemas"]["AmoCRMPipelineRead"][];
    };
    /** AmoCRMRuleRead */
    AmoCRMRuleRead: {
      rule: components["schemas"]["AmoCRMStageTarget"] | null;
    };
    /** AmoCRMStageTarget */
    AmoCRMStageTarget: {
      /** Pipeline Id */
      pipeline_id: number;
      /** Status Id */
      status_id: number;
      /**
       * Create On Entry
       * @default false
       */
      create_on_entry: boolean;
    };
    /** AmoCRMStatusRead */
    AmoCRMStatusRead: {
      /** Id */
      id: number;
      /** Name */
      name: string;
    };
    /** AvatarResponse */
    AvatarResponse: {
      /** Avatar Url */
      avatar_url: string;
    };
    /** BackupCodesResponse */
    BackupCodesResponse: {
      /** Backup Codes */
      backup_codes: string[];
    };
    /** BillingBalanceRead */
    BillingBalanceRead: {
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Contacts Balance */
      contacts_balance: number;
      /** Period Contacts Granted */
      period_contacts_granted: number;
      /** Contacts Expires At */
      contacts_expires_at: string | null;
      /** Trial Granted At */
      trial_granted_at: string | null;
      /** Contacts Exhausted At */
      contacts_exhausted_at: string | null;
      /** Yookassa Available */
      yookassa_available: boolean;
      /** Robokassa Available */
      robokassa_available: boolean;
    };
    /** BillingInvoiceRequestCreate */
    BillingInvoiceRequestCreate: {
      /**
       * Request Id
       * Format: uuid
       */
      request_id: string;
      /** Contacts */
      contacts: number;
      /**
       * Duration Days
       * @enum {integer}
       */
      duration_days: 30 | 60 | 90;
      /**
       * Email
       * Format: email
       */
      email: string;
      /** Phone */
      phone: string;
      /** Telegram */
      telegram?: string | null;
    };
    /** BillingInvoiceRequestRead */
    BillingInvoiceRequestRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
    };
    /** BillingPaymentCreate */
    BillingPaymentCreate: {
      /**
       * Request Id
       * Format: uuid
       */
      request_id: string;
      /** Contacts */
      contacts: number;
      /**
       * Duration Days
       * @enum {integer}
       */
      duration_days: 30 | 60 | 90;
      /**
       * Provider
       * @default yookassa
       * @enum {string}
       */
      provider: "yookassa" | "robokassa";
    };
    /**
     * BillingPaymentProvider
     * @enum {string}
     */
    BillingPaymentProvider: "yookassa" | "robokassa" | "invoice";
    /** BillingPaymentRead */
    BillingPaymentRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      provider: components["schemas"]["BillingPaymentProvider"];
      /** Contacts */
      contacts: number;
      /** Duration Days */
      duration_days: number;
      /** Amount Kopecks */
      amount_kopecks: number;
      /**
       * Currency
       * @constant
       */
      currency: "RUB";
      /**
       * Status
       * @enum {string}
       */
      status:
        | "pending"
        | "waiting_for_capture"
        | "succeeded"
        | "canceled"
        | "creation_unconfirmed";
      /** Checkout Url */
      checkout_url: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Confirmed At */
      confirmed_at: string | null;
    };
    /** BillingQuoteRead */
    BillingQuoteRead: {
      /** Contacts */
      contacts: number;
      /**
       * Duration Days
       * @enum {integer}
       */
      duration_days: 30 | 60 | 90;
      /** Unit Price Kopecks */
      unit_price_kopecks: number;
      /** Contacts Cost Kopecks */
      contacts_cost_kopecks: number;
      /** Extension Fee Kopecks */
      extension_fee_kopecks: number;
      /** Amount Kopecks */
      amount_kopecks: number;
      /**
       * Contacts Expires At
       * Format: date-time
       */
      contacts_expires_at: string;
    };
    /** Body_send_file_api_v1_conversations__conversation_id__messages_file_post */
    Body_send_file_api_v1_conversations__conversation_id__messages_file_post: {
      /** File */
      file: string;
      /**
       * Client Message Id
       * Format: uuid
       */
      client_message_id: string;
      /**
       * Caption
       * @default
       */
      caption: string;
    };
    /** Body_send_media_api_v1_conversations__conversation_id__messages_media_post */
    Body_send_media_api_v1_conversations__conversation_id__messages_media_post: {
      /** Attachments */
      attachments: string[];
      /** Attachment Kinds */
      attachment_kinds: ("photo" | "file")[];
      /**
       * Client Message Id
       * Format: uuid
       */
      client_message_id: string;
      /**
       * Caption
       * @default
       */
      caption: string;
    };
    /** Body_send_photo_api_v1_conversations__conversation_id__messages_photo_post */
    Body_send_photo_api_v1_conversations__conversation_id__messages_photo_post: {
      /** Photo */
      photo: string;
      /**
       * Client Message Id
       * Format: uuid
       */
      client_message_id: string;
      /**
       * Caption
       * @default
       */
      caption: string;
    };
    /** Body_upload_avatar_api_v1_auth_me_avatar_post */
    Body_upload_avatar_api_v1_auth_me_avatar_post: {
      /** File */
      file: string;
    };
    /** BusinessMetadata */
    BusinessMetadata: {
      stage_1?: components["schemas"]["BusinessStage1"] | null;
      stage_2?: components["schemas"]["BusinessStage2"] | null;
      stage_3?: components["schemas"]["OnboardingCompleteRequest"] | null;
    };
    /** BusinessProfile */
    BusinessProfile: {
      /**
       * About Company
       * @default
       */
      about_company: string;
      /**
       * Goods And Services
       * @default
       */
      goods_and_services: string;
      /**
       * Benefits
       * @default
       */
      benefits: string;
    };
    /** BusinessStage1 */
    BusinessStage1: {
      /** Agent Specifications */
      agent_specifications?: components["schemas"]["AgentSpecification"][];
    };
    /** BusinessStage2 */
    BusinessStage2: {
      /** About Company */
      about_company: string;
      /** Goods And Services */
      goods_and_services: string;
      /**
       * Benefits
       * @default
       */
      benefits: string;
      /**
       * Number Of Employees
       * @default not_specified
       */
      number_of_employees: string;
      /** Questions And Answers */
      questions_and_answers?: string | null;
    };
    /** CatalogModelRead */
    CatalogModelRead: {
      /** Display Name */
      display_name?: string | null;
      /** Display Provider */
      display_provider?: string | null;
      /** Fallback Model Id */
      fallback_model_id?: string | null;
      /** History Messages */
      history_messages?: number | null;
      /** Context Window Tokens */
      context_window_tokens?: number | null;
      /** Max Input Tokens */
      max_input_tokens?: number | null;
      model_parameters?: components["schemas"]["GenerationParameters"];
      /** User Visible Parameters */
      user_visible_parameters?:
        | (
            | (
                | "temperature"
                | "top_p"
                | "top_k"
                | "min_p"
                | "top_a"
                | "frequency_penalty"
                | "presence_penalty"
                | "repetition_penalty"
                | "seed"
              )
            | "reasoning_effort"
          )[]
        | null;
      /** Id */
      id: string;
      /** Label */
      label: string;
      /** Provider */
      provider: string;
      /** Available */
      available: boolean;
      /** Enabled */
      enabled: boolean;
      /** Input Modalities */
      input_modalities: string[];
      /** Output Modalities */
      output_modalities: string[];
      /** Supported Parameters */
      supported_parameters: string[];
      /** Endpoints */
      endpoints?: string[] | null;
      /** Context Length */
      context_length: number | null;
      /** Max Prompt Tokens */
      max_prompt_tokens: number | null;
      /** Max Completion Tokens */
      max_completion_tokens: number | null;
      provider_parameter_defaults?: components["schemas"]["GenerationParameters"];
      /** Reasoning Efforts */
      reasoning_efforts?:
        | ("max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none")[]
        | null;
      /** Default Reasoning Effort */
      default_reasoning_effort?:
        | ("max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none")
        | null;
      pricing?: components["schemas"]["CatalogPricing"] | null;
      /** Replacement Model Id */
      replacement_model_id?: string | null;
      /** Default Display Name */
      readonly default_display_name: string;
      /** Effective Label */
      readonly effective_label: string;
      /** Effective Provider */
      readonly effective_provider: string;
    };
    /** CatalogModelUpdate */
    CatalogModelUpdate: {
      /** Display Name */
      display_name?: string | null;
      /** Display Provider */
      display_provider?: string | null;
      /** Fallback Model Id */
      fallback_model_id?: string | null;
      /** History Messages */
      history_messages?: number | null;
      /** Context Window Tokens */
      context_window_tokens?: number | null;
      /** Max Input Tokens */
      max_input_tokens?: number | null;
      model_parameters?: components["schemas"]["GenerationParameters"];
      /** User Visible Parameters */
      user_visible_parameters?:
        | (
            | (
                | "temperature"
                | "top_p"
                | "top_k"
                | "min_p"
                | "top_a"
                | "frequency_penalty"
                | "presence_penalty"
                | "repetition_penalty"
                | "seed"
              )
            | "reasoning_effort"
          )[]
        | null;
      /** Expected Revision */
      expected_revision: number;
      /** Enabled */
      enabled: boolean;
    };
    /**
     * CatalogPricing
     * @description Public OpenRouter list prices represented as decimal USD strings.
     */
    CatalogPricing: {
      /** Input Usd Per Million */
      input_usd_per_million?: string | null;
      /** Output Usd Per Million */
      output_usd_per_million?: string | null;
      /** Cache Read Usd Per Million */
      cache_read_usd_per_million?: string | null;
      /** Cache Write Usd Per Million */
      cache_write_usd_per_million?: string | null;
      /** Request Usd */
      request_usd?: string | null;
      /**
       * Conditional Rates
       * @default false
       */
      conditional_rates: boolean;
    };
    /** CatalogRead */
    CatalogRead: {
      /** Revision */
      revision: number;
      /** Models */
      models: components["schemas"]["CatalogModelRead"][];
    };
    /** ChangePasswordRequest */
    ChangePasswordRequest: {
      /** Current Password */
      current_password: string;
      /** New Password */
      new_password: string;
    };
    /** ChannelCreate */
    ChannelCreate: {
      /**
       * Provider
       * @enum {string}
       */
      provider: "telegram_bot" | "vk_community" | "hh";
      /** Token */
      token: string;
      /** Group Id */
      group_id?: number | null;
      /** Name */
      name?: string | null;
      /** Funnel Id */
      funnel_id?: string | null;
    };
    /** ChannelEventDetailRead */
    ChannelEventDetailRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Provider Event Id */
      provider_event_id: string;
      /** Event Type */
      event_type: string;
      /** Connection Id */
      connection_id: string | null;
      /** Funnel Id At Receipt */
      funnel_id_at_receipt: string | null;
      /**
       * Received At
       * Format: date-time
       */
      received_at: string;
      /**
       * Processing Status
       * @enum {string}
       */
      processing_status:
        "pending" | "processed" | "unsupported" | "failed" | "legacy";
      /** Attempt Count */
      attempt_count: number;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Processed At */
      processed_at: string | null;
      /** Last Error Code */
      last_error_code: string | null;
      /** Payload */
      payload: {
        [key: string]: unknown;
      };
    };
    /** ChannelEventPageRead */
    ChannelEventPageRead: {
      /** Items */
      items: components["schemas"]["ChannelEventRead"][];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** ChannelEventRead */
    ChannelEventRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Provider Event Id */
      provider_event_id: string;
      /** Event Type */
      event_type: string;
      /** Connection Id */
      connection_id: string | null;
      /** Funnel Id At Receipt */
      funnel_id_at_receipt: string | null;
      /**
       * Received At
       * Format: date-time
       */
      received_at: string;
      /**
       * Processing Status
       * @enum {string}
       */
      processing_status:
        "pending" | "processed" | "unsupported" | "failed" | "legacy";
      /** Attempt Count */
      attempt_count: number;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Processed At */
      processed_at: string | null;
      /** Last Error Code */
      last_error_code: string | null;
    };
    /** ChannelRead */
    ChannelRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /**
       * Provider
       * @enum {string}
       */
      provider:
        | "telegram_bot"
        | "vk_community"
        | "hh"
        | "telegram_premium"
        | "whatsapp_wazzup"
        | "instagram_official";
      /** External Id */
      external_id: string;
      /** Name */
      name: string;
      /** Profile */
      profile: {
        [key: string]: unknown;
      };
      /** Funnel Id */
      funnel_id: string | null;
      /**
       * Status
       * @enum {string}
       */
      status: "active" | "disconnected" | "needs_reconnect" | "pending";
      /** Last Checked At */
      last_checked_at: string | null;
      /** Last Error Code */
      last_error_code: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Wazzup Account Id */
      wazzup_account_id?: string | null;
    };
    /** ChannelReconnect */
    ChannelReconnect: {
      /** Token */
      token: string;
    };
    /** ChannelUpdate */
    ChannelUpdate: {
      /** Name */
      name?: string | null;
      /** Funnel Id */
      funnel_id?: string | null;
    };
    /** ChannelValidate */
    ChannelValidate: {
      /**
       * Provider
       * @enum {string}
       */
      provider: "telegram_bot" | "vk_community" | "hh";
      /** Token */
      token: string;
      /** Group Id */
      group_id?: number | null;
    };
    /** ChannelValidationRead */
    ChannelValidationRead: {
      /**
       * Provider
       * @enum {string}
       */
      provider: "telegram_bot" | "vk_community" | "hh";
      /** External Id */
      external_id: string;
      /** Profile */
      profile: {
        [key: string]: unknown;
      };
    };
    /** ClassificationProbabilityRead */
    ClassificationProbabilityRead: {
      /** Status Id */
      status_id: string;
      /** Status Name */
      status_name: string;
      /** Probability */
      probability: number;
    };
    /**
     * ClientAddressing
     * @enum {string}
     */
    ClientAddressing: "informal" | "formal";
    /**
     * CommunicationTone
     * @enum {string}
     */
    CommunicationTone: "friendly" | "business";
    /** ContactConversationRead */
    ContactConversationRead: {
      /** Provider */
      provider: string;
      /**
       * Identity Id
       * Format: uuid
       */
      identity_id: string;
      /**
       * Conversation Id
       * Format: uuid
       */
      conversation_id: string;
      /** Channel Id */
      channel_id: string | null;
      /** Url */
      url: string;
    };
    /** ContactDetail */
    ContactDetail: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Revision */
      revision: number;
      /** Display Name */
      display_name: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Providers */
      providers: string[];
      /** Last Seen At */
      last_seen_at: string | null;
      /** Email */
      email: string | null;
      /** Phone */
      phone: string | null;
      /** Avatar Url */
      avatar_url: string | null;
      /** Conversations */
      conversations: components["schemas"]["ContactConversationRead"][];
      /** Identities */
      identities: components["schemas"]["ExternalIdentityRead"][];
    };
    /** ContactPage */
    ContactPage: {
      /** Items */
      items: components["schemas"]["ContactSummary"][];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** ContactSummary */
    ContactSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Revision */
      revision: number;
      /** Display Name */
      display_name: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Providers */
      providers: string[];
      /** Last Seen At */
      last_seen_at: string | null;
      /** Email */
      email: string | null;
      /** Phone */
      phone: string | null;
      /** Avatar Url */
      avatar_url: string | null;
      /** Conversations */
      conversations: components["schemas"]["ContactConversationRead"][];
    };
    /** ContactUpdate */
    ContactUpdate: {
      /** Expected Revision */
      expected_revision: number;
      /** Display Name */
      display_name?: string | null;
      /** Email */
      email?: string | null;
      /** Phone */
      phone?: string | null;
    };
    /** ConversationAgentAuthor */
    ConversationAgentAuthor: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "agent";
      /** Id */
      id: string | null;
      /** Display Name */
      display_name: string;
      /** Avatar Url */
      avatar_url?: string | null;
    };
    /** ConversationAgentPatch */
    ConversationAgentPatch: {
      /**
       * Binding Id
       * Format: uuid
       */
      binding_id: string;
      /** Paused */
      paused: boolean;
    };
    /** ConversationAgentRead */
    ConversationAgentRead: {
      /**
       * Binding Id
       * Format: uuid
       */
      binding_id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Agent Name */
      agent_name: string;
      /** Paused */
      paused: boolean;
    };
    /** ConversationCancelResult */
    ConversationCancelResult: {
      /** Cancelled Count */
      cancelled_count: number;
    };
    /** ConversationChannelAuthor */
    ConversationChannelAuthor: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "channel";
      /** Id */
      id: string | null;
      /** Display Name */
      display_name: string;
      /** Avatar Url */
      avatar_url: string | null;
      /** Channel Name */
      channel_name: string | null;
      /** Provider */
      provider: string | null;
      /** External Id */
      external_id: string | null;
      /** Status */
      status: string | null;
      /** Username */
      username: string | null;
      /** Profile Url */
      profile_url: string | null;
      /** Archived */
      archived: boolean;
    };
    /** ConversationFailedMessagePage */
    ConversationFailedMessagePage: {
      /** Items */
      items: string[];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** ConversationMessage */
    ConversationMessage: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Conversation Id
       * Format: uuid
       */
      conversation_id: string;
      /** Sequence */
      sequence: number;
      /** Direction */
      direction: string;
      /** System Event */
      system_event?:
        | (
            | components["schemas"]["InquiryTimelineEvent"]
            | components["schemas"]["AgentTimelineEvent"]
          )
        | null;
      /** Author Name */
      author_name: string | null;
      /** Author User Id */
      author_user_id: string | null;
      /** Author Agent Id */
      author_agent_id?: string | null;
      /** Author Contact Id */
      author_contact_id: string | null;
      /** Author External Identity Id */
      author_external_identity_id: string | null;
      /** Author Avatar Url */
      author_avatar_url: string | null;
      /** Delivery Status */
      delivery_status: string | null;
      /** Delivery Error Code */
      delivery_error_code: string | null;
      /** Provider Delivery Status */
      provider_delivery_status?:
        ("accepted" | "sent" | "delivered" | "read" | "error") | null;
      /**
       * Occurred At
       * Format: date-time
       */
      occurred_at: string;
      /** Edited At */
      edited_at: string | null;
      reply_to: components["schemas"]["ConversationMessageReply"] | null;
      /** Parts */
      parts: components["schemas"]["ConversationMessagePart"][];
    };
    /**
     * ConversationMessageAuthor
     * @description The persisted outgoing author's details, scoped by its message.
     */
    ConversationMessageAuthor:
      | components["schemas"]["ConversationChannelAuthor"]
      | components["schemas"]["ConversationUserAuthor"]
      | components["schemas"]["ConversationAgentAuthor"];
    /** ConversationMessagePage */
    ConversationMessagePage: {
      /** Items */
      items: components["schemas"]["ConversationMessage"][];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** ConversationMessagePart */
    ConversationMessagePart: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Position */
      position: number;
      /** Kind */
      kind: string;
      /** Text */
      text: string | null;
      /** Media Type */
      media_type: string | null;
      /** Size Bytes */
      size_bytes: number | null;
      /** File Name */
      file_name: string | null;
      /** Duration Seconds */
      duration_seconds: number | null;
      /** Width */
      width: number | null;
      /** Height */
      height: number | null;
      /** Media Url */
      media_url: string | null;
      /** Media Url Expires At */
      media_url_expires_at: string | null;
    };
    /** ConversationMessageReply */
    ConversationMessageReply: {
      /** Message Id */
      message_id: string | null;
      /** Author Name */
      author_name: string | null;
      /** Text */
      text: string | null;
      /**
       * Content Type
       * @enum {string}
       */
      content_type: "text" | "image" | "file" | "voice" | "unknown";
      /** Thumbnail Url */
      thumbnail_url: string | null;
      /** Thumbnail Url Expires At */
      thumbnail_url_expires_at: string | null;
    };
    /** ConversationMessageRevision */
    ConversationMessageRevision: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Revision No */
      revision_no: number;
      /**
       * Changed At
       * Format: date-time
       */
      changed_at: string;
      /** Is Current */
      is_current: boolean;
      /** Parts */
      parts: components["schemas"]["ConversationMessageRevisionPart"][];
    };
    /** ConversationMessageRevisionPage */
    ConversationMessageRevisionPage: {
      /** Items */
      items: components["schemas"]["ConversationMessageRevision"][];
      /** Next Cursor */
      next_cursor: number | null;
    };
    /** ConversationMessageRevisionPart */
    ConversationMessageRevisionPart: {
      /** Position */
      position: number;
      /** Kind */
      kind: string;
      /** Text */
      text: string | null;
      /** Media Type */
      media_type: string | null;
      /** Size Bytes */
      size_bytes: number | null;
      /** File Name */
      file_name: string | null;
      /** Duration Seconds */
      duration_seconds: number | null;
      /** Width */
      width: number | null;
      /** Height */
      height: number | null;
    };
    /** ConversationNotificationSettings */
    ConversationNotificationSettings: {
      /**
       * Conversation Id
       * Format: uuid
       */
      conversation_id: string;
      /** Sound Enabled */
      sound_enabled: boolean;
      /** Notifications Enabled */
      notifications_enabled: boolean;
    };
    /** ConversationNotificationSettingsPage */
    ConversationNotificationSettingsPage: {
      /** Items */
      items: components["schemas"]["ConversationNotificationSettings"][];
    };
    /** ConversationNotificationSettingsPatch */
    ConversationNotificationSettingsPatch: {
      /** Sound Enabled */
      sound_enabled?: boolean | null;
      /** Notifications Enabled */
      notifications_enabled?: boolean | null;
    };
    /** ConversationPage */
    ConversationPage: {
      /** Items */
      items: components["schemas"]["ConversationSummary"][];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** ConversationReadRequest */
    ConversationReadRequest: {
      /** Message Ids */
      message_ids: string[];
    };
    /** ConversationReadResult */
    ConversationReadResult: {
      /** Unread Count */
      unread_count: number;
      /** Changed */
      changed: boolean;
    };
    /** ConversationSendRequest */
    ConversationSendRequest: {
      /** Text */
      text: string;
      /**
       * Client Message Id
       * Format: uuid
       */
      client_message_id: string;
    };
    /** ConversationSummary */
    ConversationSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Kind */
      kind: string;
      /** Title */
      title: string;
      /** Avatar Url */
      avatar_url: string | null;
      /** Contact Id */
      contact_id: string | null;
      /** Primary External Identity Id */
      primary_external_identity_id: string | null;
      /** Profile Url */
      profile_url: string | null;
      /** Channel Id */
      channel_id: string | null;
      /** Channel Provider */
      channel_provider: string | null;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Unread Count */
      unread_count: number;
      last_message: components["schemas"]["ConversationMessage"] | null;
    };
    /** ConversationUnreadCount */
    ConversationUnreadCount: {
      /** Unread Count */
      unread_count: number;
    };
    /** ConversationUserAuthor */
    ConversationUserAuthor: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind: "user";
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Display Name */
      display_name: string;
      /** Avatar Url */
      avatar_url: string | null;
      /** Email */
      email: string | null;
      /** Telegram */
      telegram: string | null;
      /** Workspace Role */
      workspace_role: string | null;
    };
    /** CurrentWorkspaceResponse */
    CurrentWorkspaceResponse: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Role */
      role: string;
      /** Timezone */
      timezone: string;
    };
    /** DecisionRouting */
    DecisionRouting: {
      /** Only */
      only?: string[] | null;
      /** Order */
      order?: string[] | null;
      /** Allow Fallbacks */
      allow_fallbacks?: boolean | null;
      /** Zdr */
      zdr?: boolean | null;
    };
    /** EmailCodeRequest */
    EmailCodeRequest: {
      /**
       * Email
       * Format: email
       */
      email: string;
      /** Code */
      code: string;
    };
    /** EmailRequest */
    EmailRequest: {
      /**
       * Email
       * Format: email
       */
      email: string;
    };
    /** EmailVerificationResendResponse */
    EmailVerificationResendResponse: {
      /** Detail */
      detail: string;
      resend?: components["schemas"]["EmailVerificationResendTiming"] | null;
    };
    /** EmailVerificationResendTiming */
    EmailVerificationResendTiming: {
      /** Retry After Seconds */
      retry_after_seconds: number;
      /** Hourly Limit */
      hourly_limit: boolean;
    };
    /** EmailVerificationResponse */
    EmailVerificationResponse: {
      /**
       * Verified
       * @default true
       * @constant
       */
      verified: true;
      /** Invitation Status */
      invitation_status?: ("accepted" | "unavailable") | null;
      session?: components["schemas"]["TokenResponse"] | null;
    };
    /** ExternalIdentityRead */
    ExternalIdentityRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Provider */
      provider: string;
      /** External User Id */
      external_user_id: string;
      /** Display Name */
      display_name: string;
      /**
       * Last Seen At
       * Format: date-time
       */
      last_seen_at: string;
      /** Avatar Url */
      avatar_url: string | null;
      /** Profile Url */
      profile_url: string | null;
      /** Provider Dialog Url */
      provider_dialog_url: string | null;
      /** Profile Data */
      profile_data: {
        [key: string]: unknown;
      };
      /** Profile Refreshed At */
      profile_refreshed_at: string | null;
      /** Platform Conversations */
      platform_conversations: components["schemas"]["ContactConversationRead"][];
    };
    /** FollowUpChannelPolicy */
    FollowUpChannelPolicy: {
      /**
       * Provider
       * @enum {string}
       */
      provider:
        | "telegram_bot"
        | "vk_community"
        | "hh"
        | "whatsapp_wazzup"
        | "telegram_premium"
        | "instagram_official";
      /** Reply Window Seconds */
      reply_window_seconds: number | null;
    };
    /** FollowUpConfiguration */
    FollowUpConfiguration: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Enabled */
      enabled: boolean;
      /** Channels */
      channels: (
        | "telegram_bot"
        | "vk_community"
        | "hh"
        | "whatsapp_wazzup"
        | "telegram_premium"
        | "instagram_official"
      )[];
      /** Steps */
      steps: components["schemas"]["FollowUpStep"][];
      sending_window: components["schemas"]["FollowUpSendingWindow"];
      /**
       * Once Per Status
       * @default false
       */
      once_per_status: boolean;
      /**
       * Continue After Operator Reply
       * @default false
       */
      continue_after_operator_reply: boolean;
    };
    /** FollowUpSendingWindow */
    FollowUpSendingWindow: {
      /** Enabled */
      enabled: boolean;
      /** Timezone */
      timezone: string;
      /** Start */
      start: string;
      /** End */
      end: string;
    };
    /** FollowUpStep */
    FollowUpStep: {
      /** Delay */
      delay: number;
      /**
       * Unit
       * @enum {string}
       */
      unit: "seconds" | "minutes" | "hours" | "days";
      /**
       * Mode
       * @enum {string}
       */
      mode: "prompt" | "text";
      /** Prompt */
      prompt: string;
      /** Text */
      text: string;
      /** Fallback */
      fallback: string;
    };
    /** FunnelCreate */
    FunnelCreate: {
      /** Name */
      name: string;
      /** Statuses */
      statuses: components["schemas"]["StatusCreate"][];
    };
    /** FunnelDeletionImpact */
    FunnelDeletionImpact: {
      /** Active Channels */
      active_channels: components["schemas"]["LinkedChannelRead"][];
    };
    /** FunnelRead */
    FunnelRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /** Name */
      name: string;
      /** Statuses */
      statuses: components["schemas"]["StatusRead"][];
    };
    /** FunnelStatusDraft */
    FunnelStatusDraft: {
      /** Name */
      name: string;
      /** Description */
      description?: string | null;
      /** Classification Instructions */
      classification_instructions?: string | null;
      /**
       * Color
       * @default violet
       * @enum {string}
       */
      color:
        | "violet"
        | "blue"
        | "cyan"
        | "mint"
        | "amber"
        | "coral"
        | "pink"
        | "slate";
      /** Id */
      id?: string | null;
    };
    /** FunnelUpdate */
    FunnelUpdate: {
      /** Name */
      name: string;
      /** Statuses */
      statuses?: components["schemas"]["FunnelStatusDraft"][] | null;
    };
    /** GenerationParameters */
    GenerationParameters: {
      /** Temperature */
      temperature?: number | null;
      /** Top P */
      top_p?: number | null;
      /** Frequency Penalty */
      frequency_penalty?: number | null;
      /** Presence Penalty */
      presence_penalty?: number | null;
      /** Max Tokens */
      max_tokens?: number | null;
      /** Top K */
      top_k?: number | null;
      /** Min P */
      min_p?: number | null;
      /** Top A */
      top_a?: number | null;
      /** Repetition Penalty */
      repetition_penalty?: number | null;
      /** Seed */
      seed?: number | null;
      /** Reasoning Effort */
      reasoning_effort?:
        | ("max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none")
        | null;
    };
    /** GoogleCalendarAuthorizationRead */
    GoogleCalendarAuthorizationRead: {
      /** Authorization Url */
      authorization_url: string;
    };
    /** GoogleCalendarAuthorizationStart */
    GoogleCalendarAuthorizationStart: {
      /** Agent Id */
      agent_id?: string | null;
    };
    /** GoogleCalendarBinding */
    GoogleCalendarBinding: {
      /** Account Key */
      account_key: string;
      /** Calendars */
      calendars: components["schemas"]["GoogleCalendarTarget"][];
      /** Timezone */
      timezone?: string | null;
      /**
       * Instruction
       * @default
       */
      instruction: string;
    };
    /** GoogleCalendarConnectionRead */
    GoogleCalendarConnectionRead: {
      /**
       * Status
       * @enum {string}
       */
      status:
        | "not_configured"
        | "disconnected"
        | "connected"
        | "reconnect_required"
        | "unavailable";
      /**
       * Linked
       * @default false
       */
      linked: boolean;
      /** Account Key */
      account_key?: string | null;
      /** Connected At */
      connected_at?: string | null;
      /** Avatar Url */
      avatar_url?: string | null;
      /** Problem */
      problem?:
        | (
            | "network"
            | "timeout"
            | "rate_limited"
            | "configuration"
            | "provider"
          )
        | null;
      /** Calendars */
      calendars?: components["schemas"]["GoogleCalendarRead"][];
    };
    /** GoogleCalendarRead */
    GoogleCalendarRead: {
      /** Id */
      id: string;
      /** Name */
      name: string;
      /** Timezone */
      timezone: string | null;
      /**
       * Access Role
       * @enum {string}
       */
      access_role:
        | "freeBusyReader"
        | "reader"
        | "writer"
        | "writerWithoutPrivateAccess"
        | "owner";
      /** Primary */
      primary: boolean;
    };
    /** GoogleCalendarTarget */
    GoogleCalendarTarget: {
      /** Id */
      id: string;
      /** Name */
      name: string;
      /** Timezone */
      timezone?: string | null;
    };
    /** HHOAuthComplete */
    HHOAuthComplete: {
      /** State */
      state: string;
      /** Code */
      code: string;
    };
    /** HHOAuthCompleted */
    HHOAuthCompleted: {
      /**
       * Request Id
       * Format: uuid
       */
      request_id: string;
      profile: components["schemas"]["ChannelValidationRead"];
    };
    /** HHOAuthConfirm */
    HHOAuthConfirm: {
      /**
       * Request Id
       * Format: uuid
       */
      request_id: string;
      /** Name */
      name?: string | null;
      /** Funnel Id */
      funnel_id?: string | null;
    };
    /** HHOAuthStart */
    HHOAuthStart: {
      /** Channel Id */
      channel_id?: string | null;
    };
    /** HHOAuthStarted */
    HHOAuthStarted: {
      /** Authorization Url */
      authorization_url: string;
      /** State */
      state: string;
    };
    /** HHOAuthStatus */
    HHOAuthStatus: {
      /** Enabled */
      enabled: boolean;
    };
    /** HTTPValidationError */
    HTTPValidationError: {
      /** Detail */
      detail?: components["schemas"]["ValidationError"][];
    };
    /** ImpersonationActor */
    ImpersonationActor: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Email */
      email: string;
    };
    /** ImpersonationAuthorizeRequest */
    ImpersonationAuthorizeRequest: {
      /** Current Password */
      current_password: string;
    };
    /** ImpersonationStartRequest */
    ImpersonationStartRequest: {
      /**
       * Target User Id
       * Format: uuid
       */
      target_user_id: string;
    };
    /** ImpersonationTarget */
    ImpersonationTarget: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Email */
      email: string;
      /** Avatar Url */
      avatar_url: string;
      /** Email Verified */
      email_verified: boolean;
    };
    /** ImpersonationTargetsResponse */
    ImpersonationTargetsResponse: {
      /** Users */
      users: components["schemas"]["ImpersonationTarget"][];
      /** Total */
      total: number;
    };
    /** IncomingInvitation */
    IncomingInvitation: {
      /** Token */
      token: string;
      /** Workspace Name */
      workspace_name: string;
      /** Role */
      role: string;
      /** Inviter Name */
      inviter_name: string | null;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
    };
    /** IncomingInvitationsResponse */
    IncomingInvitationsResponse: {
      /** Invitations */
      invitations: components["schemas"]["IncomingInvitation"][];
    };
    /** InquiryClassificationRead */
    InquiryClassificationRead: {
      /**
       * Status
       * @enum {string}
       */
      status:
        "pending" | "running" | "retry" | "completed" | "skipped" | "failed";
      /** Attempt Count */
      attempt_count: number;
      /** Last Error Code */
      last_error_code: string | null;
      /** Next Attempt At */
      next_attempt_at: string | null;
      /** Outcome */
      outcome?: string | null;
      /** Selected Status Name */
      selected_status_name?: string | null;
      /** Probability */
      probability?: number | null;
      /**
       * Probabilities
       * @default []
       */
      probabilities: components["schemas"]["ClassificationProbabilityRead"][];
    };
    /** InquiryPage */
    InquiryPage: {
      /** Items */
      items: components["schemas"]["InquirySummary"][];
      /** Next Cursor */
      next_cursor: string | null;
      /** Status Counts */
      status_counts: {
        [key: string]: number;
      };
    };
    /** InquiryStateUpdate */
    InquiryStateUpdate: {
      /**
       * State
       * @enum {string}
       */
      state: "open" | "closed";
      /** Expected Revision */
      expected_revision: number;
    };
    /** InquiryStatusUpdate */
    InquiryStatusUpdate: {
      /**
       * Status Id
       * Format: uuid
       */
      status_id: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** InquirySummary */
    InquirySummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Revision */
      revision: number;
      /**
       * Contact Id
       * Format: uuid
       */
      contact_id: string;
      /** Contact Name */
      contact_name: string;
      /**
       * Funnel Id
       * Format: uuid
       */
      funnel_id: string;
      /** Funnel Name */
      funnel_name: string;
      /**
       * Status Id
       * Format: uuid
       */
      status_id: string;
      /** Status Name */
      status_name: string;
      /** State */
      state: string;
      /**
       * Opened At
       * Format: date-time
       */
      opened_at: string;
      /** Closed At */
      closed_at: string | null;
      /** Last Message Text */
      last_message_text: string | null;
    };
    /** InquiryTimelineEvent */
    InquiryTimelineEvent: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      kind:
        | "inquiry.closed"
        | "inquiry.opened"
        | "inquiry.reopened"
        | "inquiry.status_changed";
      /**
       * Inquiry Id
       * Format: uuid
       */
      inquiry_id: string;
      /** Funnel Name */
      funnel_name: string;
      /** Status Name */
      status_name: string;
      /** Previous Status Name */
      previous_status_name?: string | null;
      /**
       * Actor Kind
       * @enum {string}
       */
      actor_kind: "system" | "operator" | "agent";
      /** Actor Name */
      actor_name?: string | null;
    };
    /** InstagramOAuthConfirm */
    InstagramOAuthConfirm: {
      /** Funnel Id */
      funnel_id?: string | null;
    };
    /** InstagramOAuthStart */
    InstagramOAuthStart: {
      /** Channel Id */
      channel_id?: string | null;
    };
    /** InstagramOAuthStarted */
    InstagramOAuthStarted: {
      /**
       * Attempt Id
       * Format: uuid
       */
      attempt_id: string;
      /** Authorization Url */
      authorization_url: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
    };
    /** InstagramOAuthStatus */
    InstagramOAuthStatus: {
      /**
       * Attempt Id
       * Format: uuid
       */
      attempt_id: string;
      /**
       * Status
       * @enum {string}
       */
      status:
        "pending" | "processing" | "ready" | "confirmed" | "failed" | "expired";
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Channel Id */
      channel_id: string | null;
      /** External Id */
      external_id: string | null;
      /** Profile */
      profile: {
        [key: string]: unknown;
      };
      /** Error Code */
      error_code: string | null;
    };
    /** InvitationCreateRequest */
    InvitationCreateRequest: {
      /**
       * Email
       * Format: email
       */
      email: string;
      /**
       * Role
       * @enum {string}
       */
      role: "admin" | "manager" | "reader";
    };
    /** InvitationPublicResponse */
    InvitationPublicResponse: {
      /** Workspace Name */
      workspace_name: string;
      /** Email */
      email: string;
      /** Role */
      role: string;
      /** Status */
      status: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Recipient Registered */
      recipient_registered: boolean;
      /** Inviter Name */
      inviter_name: string | null;
      /** Members Count */
      members_count: number;
    };
    /** InvitationSummary */
    InvitationSummary: {
      /** Workspace Name */
      workspace_name: string;
      /** Email */
      email: string;
      /** Role */
      role: string;
      /** Status */
      status: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Token */
      token: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Recipient Existing User Id */
      recipient_existing_user_id?: string | null;
      /** Recipient Name */
      recipient_name?: string | null;
    };
    /** JudgeSettings */
    JudgeSettings: {
      /**
       * Model Id
       * @default typesafe/jev-1.14
       */
      model_id: string;
      /**
       * Min Probability
       * @default 0.8
       */
      min_probability: number;
      /**
       * Min Margin
       * @default 0.15
       */
      min_margin: number;
      /**
       * History Messages
       * @default 100
       */
      history_messages: number;
      /** Max Input Tokens */
      max_input_tokens?: number | null;
      provider?: components["schemas"]["DecisionRouting"] | null;
    };
    /** LinkedChannelRead */
    LinkedChannelRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
    };
    /** LocalizedToolText */
    LocalizedToolText: {
      /** Ru */
      ru: string;
      /** En */
      en: string;
    };
    /** LoginRequest */
    LoginRequest: {
      /**
       * Email
       * Format: email
       */
      email: string;
      /** Password */
      password: string;
    };
    /** LoginTwoFactorRequest */
    LoginTwoFactorRequest: {
      /** Challenge Token */
      challenge_token: string;
      /** Code */
      code: string;
    };
    /** MeResponse */
    MeResponse: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Email */
      email: string;
      /** Telegram */
      telegram: string | null;
      /** Avatar Url */
      avatar_url: string;
      /** Platform Role */
      platform_role: string;
      /** Email Verified */
      email_verified: boolean;
      /** Workspaces */
      workspaces: components["schemas"]["WorkspaceSummary"][];
      /** Last Deleted Workspace Name */
      last_deleted_workspace_name?: string | null;
      impersonation?: components["schemas"]["ImpersonationActor"] | null;
    };
    /** MemberRoleRequest */
    MemberRoleRequest: {
      /**
       * Role
       * @enum {string}
       */
      role: "admin" | "manager" | "reader";
    };
    /** MemberSummary */
    MemberSummary: {
      /**
       * User Id
       * Format: uuid
       */
      user_id: string;
      /** Name */
      name: string;
      /** Email */
      email: string;
      /** Role */
      role: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** MembersResponse */
    MembersResponse: {
      /** Members */
      members: components["schemas"]["MemberSummary"][];
      /** Invitations */
      invitations: components["schemas"]["InvitationSummary"][];
    };
    /** MessageBufferingConfiguration */
    MessageBufferingConfiguration: {
      /** Message Buffering Enabled */
      message_buffering_enabled: boolean;
      /** Buffering Wait Seconds */
      buffering_wait_seconds: number;
      /**
       * Buffering Max Seconds
       * @description 0 means no total waiting limit; otherwise whole minutes (60–900 seconds).
       */
      buffering_max_seconds: number;
    };
    /** ModelConfigurationUpdate */
    ModelConfigurationUpdate: {
      /** Model Id */
      model_id: string;
      model_parameters: components["schemas"]["ModelParameters"];
      /** Expected Revision */
      expected_revision: number;
    };
    /** ModelParameterRead */
    ModelParameterRead: {
      /**
       * Name
       * @enum {string}
       */
      name:
        | "temperature"
        | "top_p"
        | "top_k"
        | "min_p"
        | "top_a"
        | "frequency_penalty"
        | "presence_penalty"
        | "repetition_penalty"
        | "seed";
      /** Minimum */
      minimum: number;
      /** Maximum */
      maximum: number;
      /** Step */
      step: number;
      /** Default */
      default: number;
      /** Supported */
      supported: boolean;
      /**
       * Default Applied
       * @default false
       */
      default_applied: boolean;
    };
    /** ModelParameters */
    ModelParameters: {
      /** Temperature */
      temperature?: number | null;
      /** Top P */
      top_p?: number | null;
      /** Frequency Penalty */
      frequency_penalty?: number | null;
      /** Presence Penalty */
      presence_penalty?: number | null;
      /** Max Tokens */
      max_tokens?: number | null;
      /** Top K */
      top_k?: number | null;
      /** Min P */
      min_p?: number | null;
      /** Top A */
      top_a?: number | null;
      /** Repetition Penalty */
      repetition_penalty?: number | null;
      /** Seed */
      seed?: number | null;
      /** Reasoning Effort */
      reasoning_effort?:
        | ("max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none")
        | null;
    };
    /** ModelReplacementPreview */
    ModelReplacementPreview: {
      /** Source Model Id */
      source_model_id: string;
      /** Target Model Id */
      target_model_id: string;
    };
    /** ModelReplacementRead */
    ModelReplacementRead: {
      /** Source Model Id */
      source_model_id: string;
      /** Target Model Id */
      target_model_id: string;
      /** Agents */
      agents: number;
      /** Publications */
      publications: number;
      /** Test Sessions */
      test_sessions: number;
      /** Revision */
      revision: number;
    };
    /** ModelReplacementUpdate */
    ModelReplacementUpdate: {
      /** Source Model Id */
      source_model_id: string;
      /** Target Model Id */
      target_model_id: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** NoteAuthor */
    NoteAuthor: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
    };
    /** NoteCreate */
    NoteCreate: {
      /** Text */
      text: string;
      /**
       * Target Type
       * @enum {string}
       */
      target_type: "contact" | "conversation" | "inquiry";
      /**
       * Target Id
       * Format: uuid
       */
      target_id: string;
    };
    /** NotePage */
    NotePage: {
      /** Items */
      items: components["schemas"]["NoteRead"][];
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** NoteRead */
    NoteRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Target Type
       * @enum {string}
       */
      target_type: "contact" | "conversation" | "inquiry";
      /**
       * Target Id
       * Format: uuid
       */
      target_id: string;
      /** Text */
      text: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Revision */
      revision: number;
      author: components["schemas"]["NoteAuthor"];
      last_editor: components["schemas"]["NoteAuthor"] | null;
    };
    /** NoteUpdate */
    NoteUpdate: {
      /** Text */
      text: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** NotificationChannelPreference */
    NotificationChannelPreference: {
      /** Enabled */
      enabled: boolean;
      events: components["schemas"]["NotificationEvents"];
    };
    /** NotificationEvents */
    NotificationEvents: {
      /**
       * Workspace Invitation
       * @default true
       */
      workspace_invitation: boolean;
      /**
       * Channel Reconnect Required
       * @default true
       */
      channel_reconnect_required: boolean;
      /**
       * Channel Access Restored
       * @default true
       */
      channel_access_restored: boolean;
    };
    /** NotificationList */
    NotificationList: {
      /** Items */
      items: components["schemas"]["NotificationRead"][];
      /** Unread Count */
      unread_count: number;
      /** Next Cursor */
      next_cursor: string | null;
    };
    /** NotificationPreferences */
    NotificationPreferences: {
      in_app: components["schemas"]["NotificationChannelPreference"];
      email: components["schemas"]["NotificationChannelPreference"];
      telegram: components["schemas"]["NotificationChannelPreference"];
    };
    /** NotificationPreferencesUpdate */
    NotificationPreferencesUpdate: {
      preferences: components["schemas"]["NotificationPreferences"];
      /** Expected Revision */
      expected_revision: number;
    };
    /** NotificationRead */
    NotificationRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Kind */
      kind: string;
      /** Title */
      title: string;
      /** Description */
      description: string;
      /** Target Path */
      target_path: string;
      /** Read At */
      read_at: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** NotificationSelection */
    NotificationSelection: {
      /** Ids */
      ids: string[];
    };
    /** NotificationSettings */
    NotificationSettings: {
      preferences: components["schemas"]["NotificationPreferences"];
      /** Revision */
      revision: number;
      /** Email */
      email: string;
      /** Email Available */
      email_available: boolean;
      telegram: components["schemas"]["NotificationTelegramStatus"];
    };
    /** NotificationTelegramConfirmation */
    NotificationTelegramConfirmation: {
      /**
       * Challenge Id
       * Format: uuid
       */
      challenge_id: string;
    };
    /** NotificationTelegramPending */
    NotificationTelegramPending: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Ready */
      ready: boolean;
      /** Username */
      username: string | null;
      /** Display Name */
      display_name: string | null;
    };
    /** NotificationTelegramStartLink */
    NotificationTelegramStartLink: {
      /**
       * Challenge Id
       * Format: uuid
       */
      challenge_id: string;
      /** Url */
      url: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
    };
    /** NotificationTelegramStatus */
    NotificationTelegramStatus: {
      /** Available */
      available: boolean;
      /** Bot Username */
      bot_username: string | null;
      /** Connected At */
      connected_at: string | null;
      /** Username */
      username: string | null;
      /** Display Name */
      display_name: string | null;
      pending: components["schemas"]["NotificationTelegramPending"] | null;
    };
    /** OnboardingAgentRead */
    OnboardingAgentRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
    };
    /** OnboardingBusinessRequest */
    OnboardingBusinessRequest: {
      /** About Company */
      about_company: string;
      /** Goods And Services */
      goods_and_services: string;
      /**
       * Benefits
       * @default
       */
      benefits: string;
      /**
       * Number Of Employees
       * @default not_specified
       */
      number_of_employees: string;
      /** Questions And Answers */
      questions_and_answers?: string | null;
    };
    /** OnboardingCompleteRequest */
    OnboardingCompleteRequest: {
      /** Agent Name */
      agent_name: string;
      /** Agent Aim */
      agent_aim: string;
      client_addressing: components["schemas"]["ClientAddressing"];
      communication_tone: components["schemas"]["CommunicationTone"];
      /** Communication Language */
      communication_language: string;
    };
    /** OnboardingCompletionRead */
    OnboardingCompletionRead: {
      onboarding: components["schemas"]["OnboardingSnapshot"];
      agent: components["schemas"]["OnboardingAgentRead"];
    };
    /** OnboardingCurrentRead */
    OnboardingCurrentRead: {
      onboarding: components["schemas"]["OnboardingSnapshot"] | null;
      /** Dismissed */
      dismissed: boolean;
      /** Offered */
      offered: boolean;
    };
    /**
     * OnboardingSnapshot
     * @description Public state; never includes page bodies, prompts or generation state.
     */
    OnboardingSnapshot: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      stage: components["schemas"]["OnboardingStage"];
      /** Site Url */
      site_url: string | null;
      site_profile: components["schemas"]["BusinessProfile"];
      business_metadata: components["schemas"]["BusinessMetadata"];
      /** Warnings */
      warnings: string[];
      /** Agent Id */
      agent_id: string | null;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
    };
    /** OnboardingSourceRequest */
    OnboardingSourceRequest: {
      /** Site Url */
      site_url: string | null;
    };
    /**
     * OnboardingStage
     * @enum {string}
     */
    OnboardingStage:
      | "started"
      | "site_profile_completed"
      | "business_profile_completed"
      | "agent_settings_completed"
      | "completed";
    /** OnboardingStartRequest */
    OnboardingStartRequest: {
      /** Site Url */
      site_url?: string | null;
      /** Agent Specifications */
      agent_specifications: components["schemas"]["AgentSpecification"][];
    };
    /** PasswordResetConfirmRequest */
    PasswordResetConfirmRequest: {
      /**
       * Email
       * Format: email
       */
      email: string;
      /** Code */
      code: string;
      /** New Password */
      new_password: string;
    };
    /** ProfileUpdateRequest */
    ProfileUpdateRequest: {
      /** Name */
      name: string;
      /** Telegram */
      telegram: string | null;
    };
    /** PromptVersionCreate */
    PromptVersionCreate: {
      /** Content */
      content: string;
    };
    /** PromptVersionRead */
    PromptVersionRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Version Number */
      version_number: number;
      /** Revision */
      revision: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Content */
      content: string;
    };
    /** PromptVersionSummary */
    PromptVersionSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Version Number */
      version_number: number;
      /** Revision */
      revision: number;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
    };
    /** PromptVersionUpdate */
    PromptVersionUpdate: {
      /** Content */
      content: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** RegisterRequest */
    RegisterRequest: {
      /** Name */
      name: string;
      /**
       * Email
       * Format: email
       */
      email: string;
      /** Telegram */
      telegram?: string | null;
      /** Password */
      password: string;
      /**
       * Accepted Terms
       * @constant
       */
      accepted_terms: true;
      /**
       * Accepted Privacy
       * @constant
       */
      accepted_privacy: true;
      /** Invitation Token */
      invitation_token?: string | null;
      /**
       * Timezone
       * @default Europe/Moscow
       */
      timezone: string;
      attribution?:
        components["schemas"]["RegistrationAttributionInput"] | null;
    };
    /**
     * RegistrationAttributionInput
     * @description Marketing labels are best-effort: malformed values never block sign-up.
     */
    RegistrationAttributionInput: {
      /** Referrer */
      referrer?: string | null;
      /** Site Referrer */
      site_referrer?: string | null;
      /** Utm Source */
      utm_source?: string | null;
      /** Utm Medium */
      utm_medium?: string | null;
      /** Utm Campaign */
      utm_campaign?: string | null;
      /** Utm Term */
      utm_term?: string | null;
      /** Utm Content */
      utm_content?: string | null;
      /** Ref */
      ref?: string | null;
      /** Yclid */
      yclid?: string | null;
    };
    /** RegistrationPendingResponse */
    RegistrationPendingResponse: {
      /** Email */
      email: string;
      /**
       * Verification Required
       * @default true
       * @constant
       */
      verification_required: true;
    };
    /** SessionSummary */
    SessionSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** User Agent */
      user_agent: string | null;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Last Seen At
       * Format: date-time
       */
      last_seen_at: string;
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Current */
      current: boolean;
    };
    /** SessionsResponse */
    SessionsResponse: {
      /** Sessions */
      sessions: components["schemas"]["SessionSummary"][];
    };
    /** SpecialWorkingDates */
    SpecialWorkingDates: {
      /**
       * Mode
       * @default all_day
       * @enum {string}
       */
      mode: "off" | "all_day" | "hours";
      /** Start Time */
      start_time?: string | null;
      /** End Time */
      end_time?: string | null;
      /**
       * Start Date
       * Format: date
       */
      start_date: string;
      /**
       * End Date
       * Format: date
       */
      end_date: string;
    };
    /** StatusCreate */
    StatusCreate: {
      /** Name */
      name: string;
      /** Description */
      description?: string | null;
      /** Classification Instructions */
      classification_instructions?: string | null;
      /**
       * Color
       * @default violet
       * @enum {string}
       */
      color:
        | "violet"
        | "blue"
        | "cyan"
        | "mint"
        | "amber"
        | "coral"
        | "pink"
        | "slate";
    };
    /** StatusFollowUpRead */
    StatusFollowUpRead: {
      /** Revision */
      revision: number;
      /** Configurations */
      configurations: components["schemas"]["FollowUpConfiguration"][];
      /** Channels */
      channels: components["schemas"]["FollowUpChannelPolicy"][];
      /** Max Delay Seconds */
      max_delay_seconds: number;
    };
    /** StatusFollowUpUpdate */
    StatusFollowUpUpdate: {
      /** Expected Revision */
      expected_revision: number;
      /** Configurations */
      configurations: components["schemas"]["FollowUpConfiguration"][];
    };
    /** StatusHandoffConfiguration */
    StatusHandoffConfiguration: {
      /**
       * Enabled
       * @default false
       */
      enabled: boolean;
      /** Channels */
      channels?: ("in_app" | "email" | "telegram")[];
      /** Template */
      template?: string | null;
      /** Email Subject */
      email_subject?: string | null;
      /** Summary Instructions */
      summary_instructions?: string | null;
      /**
       * Repeat
       * @default false
       */
      repeat: boolean;
      /**
       * Pause Agent
       * @default false
       */
      pause_agent: boolean;
      /**
       * On Manual Change
       * @default false
       */
      on_manual_change: boolean;
    };
    /** StatusHandoffRead */
    StatusHandoffRead: {
      /** Revision */
      revision: number;
      configuration: components["schemas"]["StatusHandoffConfiguration"];
    };
    /** StatusHandoffUpdate */
    StatusHandoffUpdate: {
      /** Expected Revision */
      expected_revision: number;
      configuration: components["schemas"]["StatusHandoffConfiguration"];
    };
    /** StatusOrder */
    StatusOrder: {
      /** Status Ids */
      status_ids: string[];
    };
    /** StatusRead */
    StatusRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Description */
      description: string | null;
      /** Classification Instructions */
      classification_instructions?: string | null;
      /**
       * Color
       * @enum {string}
       */
      color:
        | "violet"
        | "blue"
        | "cyan"
        | "mint"
        | "amber"
        | "coral"
        | "pink"
        | "slate";
      /** Position */
      position: number;
      /** Is Entry */
      is_entry: boolean;
    };
    /** StatusUpdate */
    StatusUpdate: {
      /** Name */
      name?: string | null;
      /** Description */
      description?: string | null;
      /** Classification Instructions */
      classification_instructions?: string | null;
      /** Color */
      color?:
        | (
            | "violet"
            | "blue"
            | "cyan"
            | "mint"
            | "amber"
            | "coral"
            | "pink"
            | "slate"
          )
        | null;
    };
    /** TelegramPremiumRequestCreate */
    TelegramPremiumRequestCreate: {
      /** Channel Id */
      channel_id?: string | null;
      /** Name */
      name?: string | null;
    };
    /** TelegramPremiumRequestCreated */
    TelegramPremiumRequestCreated: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Channel Id */
      channel_id: string | null;
      /**
       * Status
       * @enum {string}
       */
      status:
        | "waiting_start"
        | "waiting_telegram"
        | "missing_permissions"
        | "ready"
        | "expired"
        | "completed";
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Profile */
      profile: {
        [key: string]: string;
      } | null;
      /** Missing Permissions */
      missing_permissions?: ("can_reply" | "can_read_messages")[];
      /** Url */
      url: string;
    };
    /** TelegramPremiumRequestRead */
    TelegramPremiumRequestRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Channel Id */
      channel_id: string | null;
      /**
       * Status
       * @enum {string}
       */
      status:
        | "waiting_start"
        | "waiting_telegram"
        | "missing_permissions"
        | "ready"
        | "expired"
        | "completed";
      /**
       * Expires At
       * Format: date-time
       */
      expires_at: string;
      /** Profile */
      profile: {
        [key: string]: string;
      } | null;
      /** Missing Permissions */
      missing_permissions?: ("can_reply" | "can_read_messages")[];
    };
    /** TestConfigurationChangeRead */
    TestConfigurationChangeRead: {
      /**
       * Kind
       * @enum {string}
       */
      kind:
        "model" | "parameters" | "prompt" | "tools" | "variable" | "buffering";
      /** Name */
      name?: string | null;
      /** Before */
      before?: string | null;
      /** After */
      after?: string | null;
    };
    /** TestConfigurationEventRead */
    TestConfigurationEventRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** After Message Id */
      after_message_id: string | null;
      /** Revision */
      revision: number;
      /** Changes */
      changes: components["schemas"]["TestConfigurationChangeRead"][];
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** TestMessageCreate */
    TestMessageCreate: {
      /** Content */
      content: string;
      /** Client Message Id */
      client_message_id?: string | null;
      /** Expected Revision */
      expected_revision?: number | null;
    };
    /** TestMessageRead */
    TestMessageRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Client Message Id */
      client_message_id: string | null;
      /**
       * Role
       * @enum {string}
       */
      role: "user" | "assistant";
      /** Content */
      content: string;
      /**
       * Run Id
       * Format: uuid
       */
      run_id: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
    };
    /** TestMessageResponse */
    TestMessageResponse: {
      user_message: components["schemas"]["TestMessageRead"];
      /** User Messages */
      user_messages?: components["schemas"]["TestMessageRead"][];
      assistant_message: components["schemas"]["TestMessageRead"] | null;
      run: components["schemas"]["AgentRunSummary"];
    };
    /** TestModelCatalog */
    TestModelCatalog: {
      /** Models */
      models: components["schemas"]["TestModelRead"][];
      /** Default Model Id */
      default_model_id: string;
      /** Configured */
      configured: boolean;
    };
    /** TestModelRead */
    TestModelRead: {
      /** Id */
      id: string;
      /** Label */
      label: string;
      /** Provider */
      provider: string;
      /** Parameters */
      parameters: components["schemas"]["ModelParameterRead"][];
      /** Context Window Tokens */
      context_window_tokens?: number | null;
      /** Max Input Tokens */
      max_input_tokens?: number | null;
      /**
       * Supports Tools
       * @default true
       */
      supports_tools: boolean;
      /** Reasoning Efforts */
      reasoning_efforts?: (
        "max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none"
      )[];
      /** Default Reasoning Effort */
      default_reasoning_effort?:
        | ("max" | "xhigh" | "high" | "medium" | "low" | "minimal" | "none")
        | null;
    };
    /** TestSessionConfigurationUpdate */
    TestSessionConfigurationUpdate: {
      /** Prompt Version Id */
      prompt_version_id?: string | null;
      /** Model Id */
      model_id?: string | null;
      model_parameters?: components["schemas"]["ModelParameters"] | null;
      /** Variable Values */
      variable_values?: {
        [key: string]: string;
      } | null;
      /** Tool Configuration */
      tool_configuration?: components["schemas"]["ToolSelection"][] | null;
      message_buffering?:
        components["schemas"]["MessageBufferingConfiguration"] | null;
      /** Expected Revision */
      expected_revision: number;
      /** Expected Prompt Revision */
      expected_prompt_revision?: number | null;
    };
    /** TestSessionCreate */
    TestSessionCreate: {
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Model Id */
      model_id?: string | null;
      model_parameters?: components["schemas"]["ModelParameters"] | null;
      /** Variable Values */
      variable_values?: {
        [key: string]: string;
      } | null;
      /** Tool Configuration */
      tool_configuration?: components["schemas"]["ToolSelection"][] | null;
      message_buffering?:
        components["schemas"]["MessageBufferingConfiguration"] | null;
    };
    /** TestSessionRead */
    TestSessionRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Name */
      name: string | null;
      /** Revision */
      revision: number;
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Prompt Version Number */
      prompt_version_number: number;
      /** Prompt Revision */
      prompt_revision: number;
      /** Model Id */
      model_id: string;
      /** Model Label */
      model_label?: string | null;
      /** Model Provider */
      model_provider?: string | null;
      model_parameters: components["schemas"]["ModelParameters"];
      message_buffering: components["schemas"]["MessageBufferingConfiguration"];
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Message Count */
      message_count: number;
      /** Prompt Template */
      prompt_template: string;
      /** Prompt Content */
      prompt_content: string;
      /** Variable Values */
      variable_values: {
        [key: string]: string;
      };
      /** Variables */
      variables: {
        [key: string]: string;
      };
      /** Tool Configuration */
      tool_configuration: components["schemas"]["ToolSelection"][];
      /** Messages */
      messages: components["schemas"]["TestMessageRead"][];
      /** Runs */
      runs: components["schemas"]["AgentRunSummary"][];
      /** Events */
      events: components["schemas"]["TestConfigurationEventRead"][];
    };
    /** TestSessionRename */
    TestSessionRename: {
      /** Name */
      name: string;
      /** Expected Revision */
      expected_revision: number;
    };
    /** TestSessionSummary */
    TestSessionSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Agent Id
       * Format: uuid
       */
      agent_id: string;
      /** Name */
      name: string | null;
      /** Revision */
      revision: number;
      /**
       * Prompt Version Id
       * Format: uuid
       */
      prompt_version_id: string;
      /** Prompt Version Number */
      prompt_version_number: number;
      /** Prompt Revision */
      prompt_revision: number;
      /** Model Id */
      model_id: string;
      /** Model Label */
      model_label?: string | null;
      /** Model Provider */
      model_provider?: string | null;
      model_parameters: components["schemas"]["ModelParameters"];
      message_buffering: components["schemas"]["MessageBufferingConfiguration"];
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Updated At
       * Format: date-time
       */
      updated_at: string;
      /** Message Count */
      message_count: number;
    };
    /** TimeContextRead */
    TimeContextRead: {
      /**
       * Observed At Utc
       * Format: date-time
       */
      observed_at_utc: string;
      /**
       * Observed At Local
       * Format: date-time
       */
      observed_at_local: string;
      /**
       * Message At Utc
       * Format: date-time
       */
      message_at_utc: string;
      /**
       * Message At Local
       * Format: date-time
       */
      message_at_local: string;
      /** Timezone */
      timezone: string;
      /**
       * Timezone Source
       * @enum {string}
       */
      timezone_source: "workspace" | "agent" | "operation";
      /** Date */
      date: string;
      /** Weekday */
      weekday: string;
      /**
       * Week Starts On
       * @constant
       */
      week_starts_on: "monday";
    };
    /** TimezonesResponse */
    TimezonesResponse: {
      /** Timezones */
      timezones: string[];
    };
    /** TokenResponse */
    TokenResponse: {
      /** Access Token */
      access_token: string;
      /**
       * Token Type
       * @default bearer
       * @constant
       */
      token_type: "bearer";
    };
    /** ToolActionRead */
    ToolActionRead: {
      /** Id */
      id: string;
      name: components["schemas"]["LocalizedToolText"];
      description: components["schemas"]["LocalizedToolText"];
      /** Requires */
      requires?: string[];
    };
    /** ToolCatalogRead */
    ToolCatalogRead: {
      /** Id */
      id: string;
      name: components["schemas"]["LocalizedToolText"];
      description: components["schemas"]["LocalizedToolText"];
      /** Icon */
      icon: string;
      /** Requires Connection */
      requires_connection: boolean;
      /** Ready */
      ready: boolean;
      /** Actions */
      actions: components["schemas"]["ToolActionRead"][];
    };
    /** ToolSelection */
    ToolSelection: {
      /** Tool Id */
      tool_id: string;
      /** Enabled */
      enabled: boolean;
      /** Enabled Actions */
      enabled_actions: string[];
      /**
       * Notification Channels
       * @description Delivery channels for send_notification. Omitted means all available channels.
       */
      notification_channels?: ("in_app" | "email" | "telegram")[] | null;
      google_calendar?: components["schemas"]["GoogleCalendarBinding"] | null;
    };
    /** TwoFactorChallengeResponse */
    TwoFactorChallengeResponse: {
      /**
       * Two Factor Required
       * @default true
       * @constant
       */
      two_factor_required: true;
      /** Challenge Token */
      challenge_token: string;
      /**
       * Expires In
       * @default 300
       */
      expires_in: number;
    };
    /** TwoFactorConfirmRequest */
    TwoFactorConfirmRequest: {
      /** Code */
      code: string;
    };
    /** TwoFactorProtectedRequest */
    TwoFactorProtectedRequest: {
      /** Code */
      code: string;
      /** Current Password */
      current_password: string;
    };
    /** TwoFactorSetupRequest */
    TwoFactorSetupRequest: {
      /** Current Password */
      current_password: string;
    };
    /** TwoFactorSetupResponse */
    TwoFactorSetupResponse: {
      /** Secret */
      secret: string;
      /** Otpauth Uri */
      otpauth_uri: string;
    };
    /** TwoFactorStatusResponse */
    TwoFactorStatusResponse: {
      /** Enabled */
      enabled: boolean;
      /** Backup Codes Remaining */
      backup_codes_remaining: number;
    };
    /** UnreadCount */
    UnreadCount: {
      /** Count */
      count: number;
    };
    /** ValidationError */
    ValidationError: {
      /** Location */
      loc: (string | number)[];
      /** Message */
      msg: string;
      /** Error Type */
      type: string;
      /** Input */
      input?: unknown;
      /** Context */
      ctx?: Record<string, never>;
    };
    /** WazzupAccountChannelsRead */
    WazzupAccountChannelsRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Is Active */
      is_active: boolean;
      /** Channels */
      channels: components["schemas"]["WazzupChannelRead"][];
    };
    /** WazzupAccountCreate */
    WazzupAccountCreate: {
      /**
       * Api Key
       * Format: password
       */
      api_key: string;
      /** Name */
      name: string;
    };
    /** WazzupAccountRead */
    WazzupAccountRead: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /** Is Active */
      is_active: boolean;
    };
    /** WazzupApiKey */
    WazzupApiKey: {
      /**
       * Api Key
       * Format: password
       */
      api_key: string;
    };
    /** WazzupChannelAdd */
    WazzupChannelAdd: {
      /** Channel Id */
      channel_id: string;
    };
    /** WazzupChannelRead */
    WazzupChannelRead: {
      /** Channel Id */
      channel_id: string;
      /** Plain Id */
      plain_id: string | null;
      /** State */
      state: string;
      /** Neira Channel Id */
      neira_channel_id: string | null;
    };
    /** WazzupChannelSelection */
    WazzupChannelSelection: {
      /** Channel Ids */
      channel_ids: string[];
    };
    /** WeeklyWorkingDay */
    WeeklyWorkingDay: {
      /**
       * Mode
       * @default all_day
       * @enum {string}
       */
      mode: "off" | "all_day" | "hours";
      /** Start Time */
      start_time?: string | null;
      /** End Time */
      end_time?: string | null;
      /** Weekday */
      weekday: number;
    };
    /** WorkspaceCreateRequest */
    WorkspaceCreateRequest: {
      /** Name */
      name: string;
      /**
       * Timezone
       * @default Europe/Moscow
       */
      timezone: string;
    };
    /** WorkspaceNameRequest */
    WorkspaceNameRequest: {
      /** Name */
      name: string;
    };
    /** WorkspaceSummary */
    WorkspaceSummary: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Name */
      name: string;
      /** Role */
      role: string;
      /** Timezone */
      timezone: string;
    };
    /** WorkspaceTimezoneRequest */
    WorkspaceTimezoneRequest: {
      /** Timezone */
      timezone: string;
    };
    /** WorkspacesResponse */
    WorkspacesResponse: {
      /** Workspaces */
      workspaces: components["schemas"]["WorkspaceSummary"][];
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
  live_health_live_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            [key: string]: string;
          };
        };
      };
    };
  };
  ready_health_ready_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            [key: string]: string;
          };
        };
      };
    };
  };
  register_api_v1_auth_register_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RegisterRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["RegistrationPendingResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  verify_email_api_v1_auth_verify_email_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["EmailCodeRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["EmailVerificationResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  resend_email_verification_api_v1_auth_verify_email_resend_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["EmailRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["EmailVerificationResendResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  request_password_reset_api_v1_auth_password_reset_request_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["EmailRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            [key: string]: string;
          };
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  confirm_password_reset_api_v1_auth_password_reset_confirm_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PasswordResetConfirmRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  login_api_v1_auth_login_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["LoginRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json":
            | components["schemas"]["TokenResponse"]
            | components["schemas"]["TwoFactorChallengeResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  finish_two_factor_login_api_v1_auth_login_2fa_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["LoginTwoFactorRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TokenResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  two_factor_status_api_v1_auth_2fa_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TwoFactorStatusResponse"];
        };
      };
    };
  };
  start_two_factor_setup_api_v1_auth_2fa_setup_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TwoFactorSetupRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TwoFactorSetupResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  confirm_two_factor_setup_api_v1_auth_2fa_confirm_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TwoFactorConfirmRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BackupCodesResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disable_two_factor_api_v1_auth_2fa_disable_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TwoFactorProtectedRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  regenerate_backup_codes_api_v1_auth_2fa_backup_codes_regenerate_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TwoFactorProtectedRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BackupCodesResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  refresh_api_v1_auth_refresh_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TokenResponse"];
        };
      };
    };
  };
  authorize_impersonation_api_v1_auth_impersonation_authorize_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImpersonationAuthorizeRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_impersonation_targets_api_v1_auth_impersonation_users_get: {
    parameters: {
      query?: {
        search?: string | null;
        limit?: number;
        offset?: number;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ImpersonationTargetsResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_impersonation_api_v1_auth_impersonation_start_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImpersonationStartRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TokenResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  stop_impersonation_api_v1_auth_impersonation_stop_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TokenResponse"];
        };
      };
    };
  };
  logout_api_v1_auth_logout_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
  me_api_v1_auth_me_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["MeResponse"];
        };
      };
    };
  };
  update_me_api_v1_auth_me_patch: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ProfileUpdateRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["MeResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  upload_avatar_api_v1_auth_me_avatar_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": components["schemas"]["Body_upload_avatar_api_v1_auth_me_avatar_post"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AvatarResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_avatar_api_v1_auth_me_avatar_delete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
  change_password_api_v1_auth_change_password_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChangePasswordRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Incorrect current password */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_sessions_api_v1_auth_sessions_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["SessionsResponse"];
        };
      };
    };
  };
  revoke_session_api_v1_auth_sessions__session_id__delete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        session_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  revoke_other_sessions_api_v1_auth_sessions_revoke_others_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
  list_workspaces_api_v1_workspaces_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WorkspacesResponse"];
        };
      };
    };
  };
  create_workspace_api_v1_workspaces_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkspaceCreateRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WorkspaceSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_workspace_api_v1_workspaces__workspace_id__delete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  rename_workspace_api_v1_workspaces__workspace_id__patch: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkspaceNameRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WorkspaceSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_timezones_api_v1_workspaces_timezones_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TimezonesResponse"];
        };
      };
    };
  };
  update_workspace_timezone_api_v1_workspaces__workspace_id__timezone_patch: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkspaceTimezoneRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WorkspaceSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  current_workspace_api_v1_workspaces_current_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["CurrentWorkspaceResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_incoming_invitations_api_v1_invitations_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["IncomingInvitationsResponse"];
        };
      };
    };
  };
  get_invitation_api_v1_invitations__token__get: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        token: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InvitationPublicResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  accept_invitation_api_v1_invitations__token__accept_post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        token: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  decline_invitation_api_v1_invitations__token__decline_post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        token: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_workspace_people_api_v1_workspaces__workspace_id__members_get: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["MembersResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_invitation_api_v1_workspaces__workspace_id__invitations_post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InvitationCreateRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InvitationSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  renew_invitation_api_v1_workspaces__workspace_id__invitations__invitation_id__renew_post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
        invitation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InvitationSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  revoke_invitation_api_v1_workspaces__workspace_id__invitations__invitation_id__delete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
        invitation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  remove_member_api_v1_workspaces__workspace_id__members__user_id__delete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
        user_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  change_member_role_api_v1_workspaces__workspace_id__members__user_id__patch: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
        user_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberRoleRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["MemberSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  leave_workspace_api_v1_workspaces__workspace_id__members_me_delete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_console_access_api_v1_admin_console_access_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminConsoleAccessResponse"];
        };
      };
    };
  };
  unlock_admin_console_api_v1_admin_console_access_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AdminConsoleAccessRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_console_activity_api_v1_admin_console_access_activity_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AdminConsoleActivityRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminConsoleAccessResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_accounts_api_v1_admin_console_billing_accounts_get: {
    parameters: {
      query?: {
        q?: string;
        limit?: number;
        offset?: number;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingAccount"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_detail_api_v1_admin_console_billing_accounts__workspace_id__get: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingDetail"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_movements_api_v1_admin_console_billing_movements_get: {
    parameters: {
      query?: {
        q?: string;
        workspace_id?: string | null;
        kind?:
          | (
              | "purchase"
              | "trial"
              | "manual_grant"
              | "manual_debit"
              | "expiration"
              | "restoration"
              | "change_expiry"
              | "charge"
            )
          | null;
        actor?: string;
        date_from?: string | null;
        date_to?: string | null;
        limit?: number;
        offset?: number;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingMovement"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_invoices_api_v1_admin_console_billing_invoices_get: {
    parameters: {
      query?: {
        q?: string;
        status?: ("new" | "issued" | "paid" | "canceled") | null;
        limit?: number;
        offset?: number;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingInvoice"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_operation_api_v1_admin_console_billing_accounts__workspace_id__operations_post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        workspace_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AdminBillingOperation"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingResult"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  admin_billing_invoice_update_api_v1_admin_console_billing_invoices__invoice_id__post: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        invoice_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AdminBillingInvoiceUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AdminBillingInvoice"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_ai_settings_api_v1_admin_console_ai_settings_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AISettingsRead"];
        };
      };
    };
  };
  update_ai_settings_api_v1_admin_console_ai_settings_put: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AISettingsUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AISettingsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_ai_model_catalog_api_v1_admin_console_ai_models_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["CatalogRead"];
        };
      };
    };
  };
  sync_ai_model_catalog_api_v1_admin_console_ai_models_sync_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["CatalogRead"];
        };
      };
    };
  };
  update_ai_model_api_v1_admin_console_ai_models__model_id__put: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        model_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CatalogModelUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["CatalogModelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  preview_ai_model_replacement_api_v1_admin_console_ai_model_replacement_preview_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ModelReplacementPreview"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ModelReplacementRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  replace_ai_model_api_v1_admin_console_ai_model_replacement_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ModelReplacementUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ModelReplacementRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_test_models_api_v1_agents_test_models_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestModelCatalog"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_test_sessions_api_v1_agents__agent_id__test_sessions_get: {
    parameters: {
      query?: {
        limit?: number;
        offset?: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestSessionSummary"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_test_session_api_v1_agents__agent_id__test_sessions_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestSessionCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestSessionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_test_session_api_v1_agents__agent_id__test_sessions__session_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestSessionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_test_session_api_v1_agents__agent_id__test_sessions__session_id__delete: {
    parameters: {
      query: {
        expected_revision: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  rename_test_session_api_v1_agents__agent_id__test_sessions__session_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestSessionRename"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestSessionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_test_configuration_api_v1_agents__agent_id__test_sessions__session_id__configuration_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestSessionConfigurationUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestSessionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  send_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestMessageCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestMessageResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  queue_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_queued_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestMessageCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TestMessageResponse"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  observe_test_run_api_v1_agents__agent_id__test_runs__run_id__stream_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": unknown;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  stream_test_message_api_v1_agents__agent_id__test_sessions__session_id__messages_stream_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        session_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestMessageCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": unknown;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_test_run_api_v1_agents__agent_id__test_runs__run_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRunRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_agent_tools_api_v1_agents__agent_id__tools_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentToolsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_agent_tools_api_v1_agents__agent_id__tools_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentToolsUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentToolsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_publication_api_v1_agents__agent_id__publication_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json":
            components["schemas"]["AgentPublicationRead"] | null;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  publish_agent_api_v1_agents__agent_id__publication_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentPublishRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentPublicationRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_connections_api_v1_agents__agent_id__connections_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentConnectionsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  connect_agent_api_v1_agents__agent_id__connections_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentConnectRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disconnect_agent_api_v1_agents__agent_id__connections__binding_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        binding_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_replies_api_v1_agents__agent_id__replies_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
        needs_attention?: boolean;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentDeliveryPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_reply_api_v1_agents__agent_id__replies__job_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        job_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentDeliveryDetail"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  retry_reply_api_v1_agents__agent_id__replies__job_id__retry_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        job_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentDeliveryRetry"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  cancel_reply_api_v1_agents__agent_id__replies__job_id__cancel_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        job_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  retry_classification_api_v1_agents__agent_id__replies__job_id__classification_retry_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        job_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_tools_api_v1_tools_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ToolCatalogRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_connection_api_v1_tools_amocrm_connection_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMConnectionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disconnect_api_v1_tools_amocrm_connection_delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_pipelines_api_v1_tools_amocrm_pipelines_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMPipelinesRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_oauth_api_v1_tools_amocrm_oauth_start_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMOAuthStartRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMRuleRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  put_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AmoCRMStageTarget"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMRuleRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_rule_api_v1_tools_amocrm_rules__funnel_id___status_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_link_api_v1_tools_amocrm_links__inquiry_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMLinkRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  put_link_api_v1_tools_amocrm_links__inquiry_id__put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AmoCRMLeadTarget"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AmoCRMLinkRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_link_api_v1_tools_amocrm_links__inquiry_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_connection_api_v1_tools_google_calendar_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["GoogleCalendarConnectionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disconnect_api_v1_tools_google_calendar_delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_oauth_api_v1_tools_google_calendar_oauth_start_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        "application/json":
          components["schemas"]["GoogleCalendarAuthorizationStart"] | null;
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["GoogleCalendarAuthorizationRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_agents_api_v1_agents_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_agent_api_v1_agents_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_agent_api_v1_agents__agent_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_agent_api_v1_agents__agent_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_agent_flags_api_v1_agents__agent_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentFlagsUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_agent_details_api_v1_agents__agent_id__details_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentDetailsUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_reply_settings_api_v1_agents__agent_id__reply_settings_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentReplySettingsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_reply_settings_api_v1_agents__agent_id__reply_settings_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentReplySettingsUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentReplySettingsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_working_hours_api_v1_agents__agent_id__working_hours_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentWorkingHoursRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_working_hours_api_v1_agents__agent_id__working_hours_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentWorkingHoursUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentWorkingHoursRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_model_configuration_api_v1_agents__agent_id__model_configuration_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ModelConfigurationUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_agent_variables_api_v1_agents__agent_id__variables_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentVariableRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_agent_variable_api_v1_agents__agent_id__variables_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentVariableCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentVariableRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_agent_variable_api_v1_agents__agent_id__variables__variable_id__put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        variable_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AgentVariableUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["AgentVariableRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_agent_variable_api_v1_agents__agent_id__variables__variable_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        variable_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_prompt_versions_api_v1_agents__agent_id__prompt_versions_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["PromptVersionSummary"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_prompt_version_api_v1_agents__agent_id__prompt_versions_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PromptVersionCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["PromptVersionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_prompt_version_api_v1_agents__agent_id__prompt_versions__version_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        version_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["PromptVersionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_prompt_version_api_v1_agents__agent_id__prompt_versions__version_id__put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        agent_id: string;
        version_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PromptVersionUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["PromptVersionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_balance_api_v1_billing_balance_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingBalanceRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_quote_api_v1_billing_quote_get: {
    parameters: {
      query: {
        contacts: number;
        duration_days: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingQuoteRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_invoice_request_api_v1_billing_invoice_requests_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["BillingInvoiceRequestCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingInvoiceRequestRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_payments_api_v1_billing_payments_get: {
    parameters: {
      query?: {
        limit?: number;
        offset?: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingPaymentRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_payment_api_v1_billing_payments_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["BillingPaymentCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingPaymentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_payment_api_v1_billing_payments__payment_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        payment_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["BillingPaymentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  receive_yookassa_api_v1_billing_webhooks_yookassa_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
  receive_robokassa_api_v1_billing_webhooks_robokassa_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "text/plain": string;
        };
      };
    };
  };
  validate_channel_api_v1_channels_validate_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChannelValidate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelValidationRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_channels_api_v1_channels_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_channel_api_v1_channels_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChannelCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  hh_oauth_status_api_v1_channels_hh_oauth_status_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HHOAuthStatus"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_hh_oauth_api_v1_channels_hh_oauth_start_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HHOAuthStart"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HHOAuthStarted"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  complete_hh_oauth_api_v1_channels_hh_oauth_complete_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HHOAuthComplete"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HHOAuthCompleted"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  confirm_hh_oauth_api_v1_channels_hh_oauth_confirm_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HHOAuthConfirm"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_wazzup_accounts_api_v1_channels_wazzup_accounts_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_wazzup_account_api_v1_channels_wazzup_accounts_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WazzupAccountCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountChannelsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  check_wazzup_account_api_v1_channels_wazzup_accounts__account_id__check_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_wazzup_channels_api_v1_channels_wazzup_accounts__account_id__channels_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountChannelsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  save_wazzup_channels_api_v1_channels_wazzup_accounts__account_id__channels_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WazzupChannelSelection"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountChannelsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  add_wazzup_channel_api_v1_channels_wazzup_accounts__account_id__channels_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WazzupChannelAdd"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountChannelsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  replace_wazzup_api_key_api_v1_channels_wazzup_accounts__account_id__api_key_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WazzupApiKey"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["WazzupAccountChannelsRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_wazzup_account_api_v1_channels_wazzup_accounts__account_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  install_wazzup_webhook_api_v1_channels_wazzup_accounts__account_id__webhook_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        account_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_telegram_premium_request_api_v1_channels_telegram_premium_requests_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TelegramPremiumRequestCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TelegramPremiumRequestCreated"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_telegram_premium_request_api_v1_channels_telegram_premium_requests__request_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        request_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["TelegramPremiumRequestRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  confirm_telegram_premium_request_api_v1_channels_telegram_premium_requests__request_id__confirm_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        request_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_instagram_oauth_api_v1_channels_instagram_oauth_start_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InstagramOAuthStart"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InstagramOAuthStarted"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_instagram_oauth_attempt_api_v1_channels_instagram_oauth_attempts__attempt_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        attempt_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InstagramOAuthStatus"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  confirm_instagram_oauth_attempt_api_v1_channels_instagram_oauth_attempts__attempt_id__confirm_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        attempt_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InstagramOAuthConfirm"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_channel_api_v1_channels__channel_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_channel_api_v1_channels__channel_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_channel_api_v1_channels__channel_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChannelUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_channel_events_api_v1_channels__channel_id__events_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelEventPageRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_channel_event_api_v1_channels__channel_id__events__event_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
        event_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelEventDetailRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  check_channel_api_v1_channels__channel_id__check_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  refresh_channel_api_v1_channels__channel_id__refresh_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disconnect_channel_api_v1_channels__channel_id__disconnect_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  reconnect_channel_api_v1_channels__channel_id__reconnect_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChannelReconnect"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  reconnect_wazzup_channel_api_v1_channels__channel_id__wazzup_reconnect_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        channel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ChannelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_contacts_api_v1_contacts_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
        search?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ContactPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_contact_api_v1_contacts__contact_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        contact_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ContactDetail"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_contact_api_v1_contacts__contact_id__delete: {
    parameters: {
      query: {
        expected_revision: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        contact_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_contact_api_v1_contacts__contact_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        contact_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ContactUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ContactDetail"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_funnels_api_v1_funnels_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"][];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_funnel_api_v1_funnels_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FunnelCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_funnel_api_v1_funnels__funnel_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_funnel_api_v1_funnels__funnel_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_funnel_api_v1_funnels__funnel_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FunnelUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_status_follow_up_api_v1_funnels__funnel_id__statuses__status_id__follow_up_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["StatusFollowUpRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  save_status_follow_up_api_v1_funnels__funnel_id__statuses__status_id__follow_up_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StatusFollowUpUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["StatusFollowUpRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_funnel_deletion_impact_api_v1_funnels__funnel_id__deletion_impact_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelDeletionImpact"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  add_status_api_v1_funnels__funnel_id__statuses_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StatusCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_status_api_v1_funnels__funnel_id__statuses__status_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_status_api_v1_funnels__funnel_id__statuses__status_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StatusUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_status_handoff_api_v1_funnels__funnel_id__statuses__status_id__handoff_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["StatusHandoffRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  save_status_handoff_api_v1_funnels__funnel_id__statuses__status_id__handoff_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StatusHandoffUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["StatusHandoffRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  reorder_statuses_api_v1_funnels__funnel_id__statuses_order_put: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StatusOrder"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  make_entry_api_v1_funnels__funnel_id__statuses__status_id__make_entry_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        funnel_id: string;
        status_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["FunnelRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_inquiries_api_v1_inquiries_get: {
    parameters: {
      query?: {
        funnel_id?: string | null;
        contact_id?: string | null;
        state?: ("open" | "closed") | null;
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InquiryPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_inquiry_api_v1_inquiries__inquiry_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InquirySummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_inquiry_status_api_v1_inquiries__inquiry_id__status_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InquiryStatusUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InquirySummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_inquiry_state_api_v1_inquiries__inquiry_id__state_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        inquiry_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InquiryStateUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["InquirySummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_conversations_api_v1_conversations_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  unread_conversation_messages_api_v1_conversations_unread_count_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationUnreadCount"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_conversation_notification_settings_api_v1_conversations_notification_settings_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationNotificationSettingsPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  stream_conversations_api_v1_conversations_stream_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": unknown;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_conversation_api_v1_conversations__conversation_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationSummary"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  remove_conversation_api_v1_conversations__conversation_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_conversation_agent_api_v1_conversations__conversation_id__agent_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json":
            components["schemas"]["ConversationAgentRead"] | null;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  patch_conversation_agent_api_v1_conversations__conversation_id__agent_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ConversationAgentPatch"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationAgentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  patch_conversation_notification_settings_api_v1_conversations__conversation_id__notification_settings_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ConversationNotificationSettingsPatch"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationNotificationSettings"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_messages_api_v1_conversations__conversation_id__messages_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessagePage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  send_message_api_v1_conversations__conversation_id__messages_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ConversationSendRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_message_api_v1_conversations__conversation_id__messages__message_id__get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
        message_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  cancel_failed_message_api_v1_conversations__conversation_id__messages__message_id__delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
        message_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_message_revisions_api_v1_conversations__conversation_id__messages__message_id__revisions_get: {
    parameters: {
      query?: {
        limit?: number;
        before_revision?: number | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
        message_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessageRevisionPage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  get_message_author_api_v1_conversations__conversation_id__messages__message_id__author_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
        message_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessageAuthor"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  send_photo_api_v1_conversations__conversation_id__messages_photo_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": components["schemas"]["Body_send_photo_api_v1_conversations__conversation_id__messages_photo_post"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  send_file_api_v1_conversations__conversation_id__messages_file_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": components["schemas"]["Body_send_file_api_v1_conversations__conversation_id__messages_file_post"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  send_media_api_v1_conversations__conversation_id__messages_media_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": components["schemas"]["Body_send_media_api_v1_conversations__conversation_id__messages_media_post"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  retry_failed_message_api_v1_conversations__conversation_id__messages__message_id__retry_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
        message_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationMessage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_failed_messages_api_v1_conversations__conversation_id__failed_messages_get: {
    parameters: {
      query?: {
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationFailedMessagePage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  cancel_all_failed_messages_api_v1_conversations__conversation_id__failed_messages_delete: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationCancelResult"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  mark_messages_read_api_v1_conversations__conversation_id__read_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ConversationReadRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ConversationReadResult"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_notification_settings_api_v1_notifications_settings_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationSettings"];
        };
      };
    };
  };
  update_notification_settings_api_v1_notifications_settings_put: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotificationPreferencesUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationSettings"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_notification_telegram_link_api_v1_notifications_settings_telegram_link_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationTelegramStartLink"];
        };
      };
    };
  };
  confirm_notification_telegram_link_api_v1_notifications_settings_telegram_confirm_post: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotificationTelegramConfirmation"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationSettings"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  disconnect_notification_telegram_api_v1_notifications_settings_telegram_delete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationSettings"];
        };
      };
    };
  };
  list_notifications_api_v1_notifications_get: {
    parameters: {
      query?: {
        search?: string | null;
        read?: "all" | "read" | "unread";
        sort?: "newest" | "oldest";
        limit?: number;
        cursor?: string | null;
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotificationList"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  unread_count_api_v1_notifications_unread_count_get: {
    parameters: {
      query?: {
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["UnreadCount"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  stream_notifications_api_v1_notifications_stream_get: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": unknown;
        };
      };
    };
  };
  mark_selected_read_api_v1_notifications_read_patch: {
    parameters: {
      query?: {
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotificationSelection"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_selected_api_v1_notifications_bulk_delete_post: {
    parameters: {
      query?: {
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotificationSelection"];
      };
    };
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  mark_read_api_v1_notifications__notification_id__read_patch: {
    parameters: {
      query?: {
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path: {
        notification_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_notification_api_v1_notifications__notification_id__delete: {
    parameters: {
      query?: {
        scope?: "workspace" | "personal";
      };
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path: {
        notification_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  list_notes_api_v1_notes_get: {
    parameters: {
      query: {
        target_type: "contact" | "conversation" | "inquiry";
        target_id: string;
        limit?: number;
        cursor?: string | null;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NotePage"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  create_note_api_v1_notes_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NoteCreate"];
      };
    };
    responses: {
      /** @description Successful Response */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NoteRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  delete_note_api_v1_notes__note_id__delete: {
    parameters: {
      query: {
        expected_revision: number;
      };
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        note_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      204: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_note_api_v1_notes__note_id__patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        note_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NoteUpdate"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["NoteRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  read_current_api_v1_onboarding_current_get: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingCurrentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  start_onboarding_api_v1_onboarding_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OnboardingStartRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingSnapshot"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  update_source_api_v1_onboarding__onboarding_id__source_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        onboarding_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OnboardingSourceRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingSnapshot"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  save_business_api_v1_onboarding__onboarding_id__business_patch: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        onboarding_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OnboardingBusinessRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingSnapshot"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  complete_onboarding_api_v1_onboarding__onboarding_id__complete_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path: {
        onboarding_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OnboardingCompleteRequest"];
      };
    };
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingCompletionRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  cancel_onboarding_api_v1_onboarding_cancel_post: {
    parameters: {
      query?: never;
      header: {
        "X-Neira-Workspace-Id": string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["OnboardingCurrentRead"];
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  current_change_state_api_v1_events_state_get: {
    parameters: {
      query?: never;
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            [key: string]: number | null;
          };
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
  stream_changes_api_v1_events_stream_get: {
    parameters: {
      query?: never;
      header?: {
        "X-Neira-Workspace-Id"?: string | null;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Successful Response */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": unknown;
        };
      };
      /** @description Validation Error */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["HTTPValidationError"];
        };
      };
    };
  };
}
