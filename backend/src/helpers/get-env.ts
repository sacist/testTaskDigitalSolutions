export const getEnv=(envVar:string)=>{
    const env=process.env[envVar]
    if(!env){
        console.log(`${envVar} не найден в .env`);
        process.exit(0)
    }
    return env
}