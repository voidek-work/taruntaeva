const { Client } = require('pg');
require('dotenv').config();

const createDatabase = async () => {
    const dbName = process.env.DB_NAME || 'taruntaeva';

    console.log(`Checking if database '${dbName}' exists...`);

    // Connect to default 'postgres' database to create the new one
    const client = new Client({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT || 5432,
        database: 'postgres', // Default maintenance DB
    });

    try {
        await client.connect();

        // Check if DB exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);

        if (res.rowCount === 0) {
            console.log(`Database '${dbName}' does not exist. Creating...`);
            // WARNING: Parameterized queries don't work for identifiers like DB names in CREATE DATABASE
            // We must carefully sanitize or assume DB_NAME is safe from config.
            await client.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database '${dbName}' created successfully.`);
        } else {
            console.log(`Database '${dbName}' already exists.`);
        }
    } catch (err) {
        console.error('Error handling database creation:', err);
        process.exit(1);
    } finally {
        await client.end();
    }
};

createDatabase();
