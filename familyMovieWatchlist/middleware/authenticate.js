import {isBlacklisted} from "../utils/token-blacklist.js"
import {verifyToken} from "../utils/jwt.js"

export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization; //req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({"error": "No token provided."});
    }
    const token = authHeader.split(" ")[1];
    if (isBlacklisted(token)) {
        return res.status(401).json({"error": "Invalid or expired token."});
    }
    const decode = verifyToken(token);
    if (!decode) {
        return res.status(401).json({"error": "Invalid or expired token."});
    }
    
    req.user = decode;
    next();
}
