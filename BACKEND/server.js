import app from './app.js'
import { mongoDB } from './Database/databaseConnectivity.js';

app.listen(process.env.PORT, ()=>{
      console.log(`server is running on ${process.env.PORT} `);
});
mongoDB(); 