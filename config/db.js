import sqlite3 from 'sqlite3';

const dbpath="C:/Users/rishi/OneDrive/Desktop/sip_uasge";

const db=new sqlite3.Database(dbpath,(err)=>{
    if(err){
        console.log('Database connection failed',err.message);
    }else{
        console.log("Database connected successfully to SQLite server");
    }
})
export default db;