import 'dotenv/config'
import app from './app';
import { getEnv } from './helpers/get-env';
import { initBatching } from './helpers/init-batching';

const startServer=async()=>{
    initBatching()
    const PORT=getEnv('PORT')
    app.listen(PORT,()=>{
        console.log('Сервер запущен')
    })
}

startServer()