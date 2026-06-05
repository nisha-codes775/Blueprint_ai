import { AppSchema } from "../schemas/appSchema.js";

export function validateArchitecture(data) {

  const result = AppSchema.safeParse(data);

  if (!result.success) {

    return {
      valid: false,
      errors: result.error.errors
    };

  }

  return {
    valid: true,
    data: result.data
  };

}