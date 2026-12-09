import mongoose from "mongoose";
const uri=process.env.MONGODB_URI;
if(!uri) throw new Error("MONGODB_URI is not configured. Add it to your deployment environment.");
type Cache={conn:typeof mongoose|null;promise:Promise<typeof mongoose>|null};
declare global{var mongooseCache:Cache|undefined}
const cache=global.mongooseCache??(global.mongooseCache={conn:null,promise:null});
export async function connectDB(){if(cache.conn)return cache.conn;if(!cache.promise)cache.promise=mongoose.connect(uri as string);cache.conn=await cache.promise;return cache.conn;}
export async function getCollection(name:string){const connection=await connectDB();const db=connection.connection.db;if(!db)throw new Error("MongoDB connection is not ready.");return db.collection(name);}