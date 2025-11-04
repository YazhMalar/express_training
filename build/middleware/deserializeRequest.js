"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deserializeRequest = void 0;
const deserializeRequest = (Serializer, key) => {
    return (req, res, next) => {
        try {
            if (!req.body[key]) {
                return res.status(400).json({ error: `Missing root key '${key}' in request body` });
            }
            req.body[key] = Serializer.deserialize(req.body[key]);
            next();
        }
        catch (error) {
            return res.status(400).json({ error: error.message });
        }
    };
};
exports.deserializeRequest = deserializeRequest;
