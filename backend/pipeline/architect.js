export function generateArchitecture(intent) {

  const architecture = {

    // CORE

    entities: [],

    apiRoutes: [],

    databaseTables: [],

    roles: intent.roles || [],

    pages: intent.pages || [],



    // NEW SECTIONS

    uiSchema: {

      layouts: [],

      components: []

    },



    authSystem: {

      roles: {},

      permissions: {}

    },



    businessLogic: {

      premiumFeatures: [],

      roleAccess: {}

    },



    databaseRelations: []

  };



  // =========================
  // USERS
  // =========================

  architecture.entities.push("users");

  architecture.databaseTables.push({

    table: "users",

    fields: [
      "id",
      "name",
      "email",
      "password",
      "role",
      "plan"
    ]

  });



  architecture.apiRoutes.push({

    route: "/api/auth/login",

    method: "POST",

    validation: {
      email: "string",
      password: "string"
    }

  });



  // =========================
  // CONTACTS FEATURE
  // =========================

  if (intent.features.includes("contacts")) {

    architecture.entities.push("contacts");



    architecture.databaseTables.push({

      table: "contacts",

      fields: [
        "id",
        "userId",
        "name",
        "phone",
        "email"
      ]

    });



    architecture.databaseRelations.push({

      table: "contacts",

      belongsTo: "users",

      foreignKey: "userId"

    });



    architecture.apiRoutes.push({

      route: "/api/contacts",

      method: "GET",

      validation: {}

    });



    architecture.pages.push("contacts-page");

  }



  // =========================
  // PAYMENTS FEATURE
  // =========================

  if (intent.features.includes("payments")) {

    architecture.entities.push("payments");



    architecture.databaseTables.push({

      table: "payments",

      fields: [
        "id",
        "amount",
        "userId",
        "status",
        "plan"
      ]

    });



    architecture.databaseRelations.push({

      table: "payments",

      belongsTo: "users",

      foreignKey: "userId"

    });



    architecture.apiRoutes.push({

      route: "/api/payments",

      method: "POST",

      validation: {
        amount: "number",
        plan: "string"
      }

    });

  }



  // =========================
  // DASHBOARD FEATURE
  // =========================

  if (intent.features.includes("dashboard")) {

    architecture.pages.push("dashboard");



    architecture.uiSchema.components.push(
      "DashboardCard",
      "Sidebar",
      "Navbar"
    );



    architecture.uiSchema.layouts.push(
      "sidebar-layout"
    );

  }



  // =========================
  // ROLE BASED ACCESS
  // =========================

  architecture.authSystem.roles = {

    admin: [
      "manage_users",
      "view_analytics",
      "manage_payments"
    ],

    user: [
      "view_dashboard",
      "manage_contacts"
    ]

  };



  architecture.authSystem.permissions = {

    analytics: ["admin"],

    dashboard: ["admin", "user"]

  };



  // =========================
  // PREMIUM FEATURES
  // =========================

  architecture.businessLogic.premiumFeatures = [

    "analytics",

    "advanced-dashboard"

  ];



  architecture.businessLogic.roleAccess = {

    admin: [
      "analytics",
      "payments"
    ],

    user: [
      "dashboard",
      "contacts"
    ]

  };



  // =========================
  // ANALYTICS PAGE
  // =========================

  architecture.pages.push("analytics-page");



  architecture.apiRoutes.push({

    route: "/api/analytics",

    method: "GET",

    validation: {}

  });



  return architecture;

}