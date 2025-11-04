import express from "express";
type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

export const deserializeRequest = (Serializer: any, key: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.body[key]) {
        return res.status(400).json({ error: `Missing root key '${key}' in request body` });
      }

      req.body[key] = Serializer.deserialize(req.body[key]);
      next();
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };
};
