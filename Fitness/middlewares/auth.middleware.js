import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    const { authorization } = req.headers;
   
    if (!authorization) {
        return next({ msg: 'no authorization header', status: 401 });
    }
    const [, token] = authorization.split(' ');
    try {
        const user = jwt.verify(token, process.env.JWT_SECRET);
        req.user = user;
        return next();
    } catch (error) {
        return next({ msg: 'invalid token', status: 403 });
    }
};