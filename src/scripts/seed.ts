import 'dotenv/config';
import { connect, disconnect } from 'mongoose';
import BookModel from '../models/book.model';
import UserModel from '../models/user.model';

/**
 * Database Seeder
 * Seeds the database with sample books and a test user
 */
class Seeder {
    private sampleBooks = [
        {
            title: 'To Kill a Mockingbird',
            author: 'Harper Lee',
            isbn: '978-0446310789',
            genre: 'Fiction',
            publishedYear: 1960,
            pages: 281,
            price: 14.99,
            description: 'A gripping tale of racial injustice and childhood innocence.',
            inStock: true,
        },
        {
            title: '1984',
            author: 'George Orwell',
            isbn: '978-0451524935',
            genre: 'Science Fiction',
            publishedYear: 1949,
            pages: 328,
            price: 12.99,
            description: 'A dystopian novel about totalitarianism and surveillance.',
            inStock: true,
        },
        {
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            isbn: '978-0743273565',
            genre: 'Fiction',
            publishedYear: 1925,
            pages: 180,
            price: 9.99,
            description: 'A story of decadence and excess in the Jazz Age.',
            inStock: true,
        },
        {
            title: 'Pride and Prejudice',
            author: 'Jane Austen',
            isbn: '978-0141439518',
            genre: 'Romance',
            publishedYear: 1813,
            pages: 432,
            price: 11.99,
            description: 'A classic romance about love and social standing.',
            inStock: true,
        },
        {
            title: 'The Hobbit',
            author: 'J.R.R. Tolkien',
            isbn: '978-0547928227',
            genre: 'Fantasy',
            publishedYear: 1937,
            pages: 310,
            price: 15.99,
            description: 'A fantasy adventure of Bilbo Baggins.',
            inStock: true,
        },
        {
            title: 'Clean Code',
            author: 'Robert C. Martin',
            isbn: '978-0132350884',
            genre: 'Technical',
            publishedYear: 2008,
            pages: 464,
            price: 39.99,
            description: 'A handbook of agile software craftsmanship.',
            inStock: true,
        },
        {
            title: 'The Catcher in the Rye',
            author: 'J.D. Salinger',
            isbn: '978-0316769488',
            genre: 'Fiction',
            publishedYear: 1951,
            pages: 277,
            price: 10.99,
            description: 'A story of teenage alienation and angst.',
            inStock: false,
        },
        {
            title: 'Steve Jobs',
            author: 'Walter Isaacson',
            isbn: '978-1451648539',
            genre: 'Biography',
            publishedYear: 2011,
            pages: 656,
            price: 24.99,
            description: 'The definitive biography of Steve Jobs.',
            inStock: true,
        },
    ];

    async run(): Promise<void> {
        try {
            const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore';
            await connect(uri);
            console.log('✅ Connected to database');

            // Create test user
            let testUser = await UserModel.findOne({ email: 'admin@bookstore.com' });
            if (!testUser) {
                testUser = await UserModel.create({
                    name: 'Admin User',
                    email: 'admin@bookstore.com',
                    password: 'admin123',
                    role: 'admin',
                });
                console.log('✅ Test user created: admin@bookstore.com / admin123');
            } else {
                console.log('ℹ️ Test user already exists');
            }

            // Clear existing books
            await BookModel.deleteMany({});
            console.log('🗑️ Cleared existing books');

            // Insert sample books
            const booksWithUser = this.sampleBooks.map((book) => ({
                ...book,
                createdBy: testUser!._id,
            }));
            await BookModel.insertMany(booksWithUser);
            console.log(`✅ Inserted ${this.sampleBooks.length} sample books`);

            await disconnect();
            console.log('✅ Database seeded successfully!');
            process.exit(0);
        } catch (error) {
            console.error('❌ Seeding failed:', error);
            process.exit(1);
        }
    }
}

// Run seeder
new Seeder().run();
