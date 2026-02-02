import { connect, connection } from 'mongoose';

class Database {
    private uri: string;

    constructor() {
        this.uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore';
    }

    public async connect(): Promise<void> {
        try {
            await connect(this.uri);
            console.log('✅ Database connected successfully');

            connection.on('error', (error) => {
                console.error('❌ MongoDB connection error:', error);
            });

            connection.on('disconnected', () => {
                console.log('⚠️ MongoDB disconnected');
            });
        } catch (error) {
            console.error('❌ Failed to connect to database:', error);
            process.exit(1);
        }
    }

    public async disconnect(): Promise<void> {
        await connection.close();
        console.log('Database disconnected');
    }
}

export default new Database();
