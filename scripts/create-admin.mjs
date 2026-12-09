import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const {MONGODB_URI,ADMIN_EMAIL,ADMIN_PASSWORD,ADMIN_NAME="NewTurn Admin"}=process.env;
if(!MONGODB_URI||!ADMIN_EMAIL||!ADMIN_PASSWORD){console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD before running npm run admin:create.");process.exit(1);}
if(ADMIN_PASSWORD.length<14){console.error("ADMIN_PASSWORD must be at least 14 characters.");process.exit(1);}
await mongoose.connect(MONGODB_URI);
const users=mongoose.connection.db.collection("users");
const email=ADMIN_EMAIL.trim().toLowerCase();
const passwordHash=await bcrypt.hash(ADMIN_PASSWORD,12);
await users.updateOne({email},{$set:{name:ADMIN_NAME,email,passwordHash,role:"admin",updatedAt:new Date()},$setOnInsert:{createdAt:new Date()}},{upsert:true});
console.log("Admin account created or updated for:",email);
await mongoose.disconnect();