import { z } from "zod";

export const AppSchema = z.object({

  entities: z.array(z.string()),

  apiRoutes: z.array(

    z.object({

      route: z.string(),

      method: z.string()

    })

  ),

  databaseTables: z.array(

    z.object({

      table: z.string(),

      fields: z.array(z.string())

    })

  ),

  roles: z.array(z.string()),

  pages: z.array(z.string())

});