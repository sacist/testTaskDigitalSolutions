import 'dotenv/config'
import prisma from "./prisma";

const chunkSize=10000

const Colors=['green','red','violet','black','blue']

const arrayToInsert:{color:string}[]=[]

for(let i=0;i<1000000;i++){
    arrayToInsert.push({color:Colors[Math.floor(Math.random()*Colors.length)]})
}

const insertItemsToPG=async()=>{
    for(let i =0;i<arrayToInsert.length;i+=chunkSize){
        await prisma.item.createMany({
            data:arrayToInsert.slice(i,i+chunkSize)
        })
    }
}

insertItemsToPG()