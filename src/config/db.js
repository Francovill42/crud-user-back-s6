import moongose from 'mongoose';

import {env} from 'env.js';

const connectDb = async () => {
    try {
        console.log('🐉Conectando a la base de datos');

        await moongose.connect(env.MONGO_URL);
        console.log('🅱️Conectado a la base de datos');
    } catch (error) {
        console.log('🚫Error al conectar a la base de datos');

        console.log(error);
    }
}

