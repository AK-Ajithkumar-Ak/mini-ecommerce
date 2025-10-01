import mongoose from 'mongoose'

function database() {
    mongoose.connect(process.env.DB_URL).then((con)=>{
        console.log("data base connected : "+ con.connection.host);        
    }).catch(()=>{
        console.log("data connection error");
    })
}

export default database