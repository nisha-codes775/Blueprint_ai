export function repairArchitecture(architecture) {

  const repaired = { ...architecture };



  repaired.databaseTables = repaired.databaseTables.map((table) => {

    // FIX INVALID FIELDS

    if (!Array.isArray(table.fields)) {

      table.fields = ["id"];

    }



    return table;

  });



  // ENSURE REQUIRED ARRAYS EXIST

  if (!Array.isArray(repaired.entities)) {
    repaired.entities = [];
  }

  if (!Array.isArray(repaired.apiRoutes)) {
    repaired.apiRoutes = [];
  }

  if (!Array.isArray(repaired.roles)) {
    repaired.roles = [];
  }

  if (!Array.isArray(repaired.pages)) {
    repaired.pages = [];
  }



  return repaired;

}