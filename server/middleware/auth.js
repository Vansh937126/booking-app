//to protect admin authorization to add new show
/*import {clerkClient} from "@clerk/express"
export  const protectAdmin=async(req,res,next)=>{
try{const {userId}=req.auth();
const user = await clerkClient.users.getUser(userId);
if(user.privateMetadata.role!="admin")
    return res.json({success:false,message:"not authorized"})
next()
}
catch(error){
  console.error("protectAdmin error:", error);
  return res.json({ success: false, message: error.message || "not authorized" });
}}*/
// to protect admin authorization to add new show
import { clerkClient } from "@clerk/express";

export const protectAdmin = async (req, res, next) => {
  try {
    console.log("1. Auth Header:", req.headers.authorization);
    console.log("2. Clerk Auth:", req.auth());

    const { userId } = req.auth();

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "userId is null - token is missing, expired, or Clerk keys mismatch",
      });
    }

    const user = await clerkClient.users.getUser(userId);
    console.log("3. User Private Metadata:", user.privateMetadata);

    if (user.privateMetadata?.role !== "admin") {
      return res.json({ success: false, message: "not authorized" });
    }

    next();
  } catch (error) {
    console.error("protectAdmin error:", error);
    return res.json({ success: false, message: error.message || "not authorized" });
  }
};
