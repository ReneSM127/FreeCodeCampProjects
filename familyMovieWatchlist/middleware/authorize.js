export function authorizeModification(req, res, next) {
    const paramsId = Number(req.params.userId);
    const id = Number(req.user.id);
    const isParent = req.user.role === "parent";
    const isChild = req.user.role === "child";
    if (!isParent && !isChild) {
        return res.status(403).json({"error": "Access denied"});
    }
    if (!isParent && (!isChild || id !== paramsId)) {
        return res.status(403).json({"error": "Access denied"});
    }
    next();
}
