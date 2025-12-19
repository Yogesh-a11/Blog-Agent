import jwt from "jsonwebtoken";

export const auth = async (req, res, next) => {
    try {
        console.log("request in middleware")
        const token = req.headers.authorization.split(" ")[1]

        if(!token){
            return res.status(401).json({error: "Unauthorized"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log("true")
        req.user = {
            id: decoded.userId,
            email: decoded.email
        }

        next()
    } catch (error) {
        console.log(error.message)
        return res.status(401).json({error: "Unauthorized"})
    }
}