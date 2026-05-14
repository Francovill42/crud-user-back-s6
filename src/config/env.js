import dotenv from `dotenv`

dotenv.config()

console.log(`👌 Variables de enterno cargadas`)

console.log(process.env.MONGO_URL)
console.log(process.env.PORT)

export const env = {
    PORT: process.env.PORT,

    MONGO_URL: process.env.MONGO_URL
}






