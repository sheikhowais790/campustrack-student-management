import { HttpError } from '../utils/httpError.js';

export function validate(schema, source = 'body') {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      return next(new HttpError(400, 'Validation failed.', result.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message }))));
    }
    req[source] = result.data;
    return next();
  };
}
