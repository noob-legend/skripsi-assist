// server/test-env.js
import dotenv from 'dotenv';
dotenv.config();
console.log('DEEPSEEK_API_KEY:', process.env.DEEPSEEK_API_KEY);
console.log('MONGO_URI:', process.env.MONGO_URI);