export function generateRuntime(architecture) {

  // SQL GENERATION

  const sqlSchemas = architecture.databaseTables.map((table) => {

    const safeFields = Array.isArray(table.fields)
      ? table.fields
      : ["id"];

    const fields = safeFields
      .map((field) => `${field} TEXT`)
      .join(", ");

    return `
CREATE TABLE ${table.table} (
  ${fields}
);
`;

  });



  // EXPRESS ROUTES

  const apiFiles = architecture.apiRoutes.map((route) => {

    return {
      endpoint: route.route,
      method: route.method,
      code: `
app.${route.method.toLowerCase()}("${route.route}", (req, res) => {
  res.json({
    message: "${route.route} working"
  });
});
`
    };

  });



  // FRONTEND PAGES

  const frontendPages = architecture.pages.map((page) => {

    return {
      page,
      component: `${page}.jsx`
    };

  });



  return {

    sqlSchemas,

    apiFiles,

    frontendPages

  };

}