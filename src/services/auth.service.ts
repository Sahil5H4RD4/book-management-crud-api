import jwt from 'jsonwebtoken';
import userRepository from '../repositories/user.repository';
import { UserLoginDTO, UserRegisterDTO, JWTPayload, IUserDocument } from '../interfaces/user.interface';
import { ApiError } from '../utils/apiError';

class AuthService {
    private jwtSecret: string;
    private jwtExpiresIn: string;

    constructor() {
        this.jwtSecret = process.env.JWT_SECRET || 'default-secret-key';
        this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
    }

    async register(userData: UserRegisterDTO): Promise<{ user: IUserDocument; token: string }> {
        // Check if email already exists
        const existingUser = await userRepository.emailExists(userData.email);
        if (existingUser) {
            throw ApiError.conflict('Email already registered');
        }

        // Create user
        const user = await userRepository.create(userData);

        // Generate token
        const token = this.generateToken(user);

        return { user, token };
    }

    async login(credentials: UserLoginDTO): Promise<{ user: IUserDocument; token: string }> {
        // Find user by email (including password)
        const user = await userRepository.findByEmail(credentials.email);
        if (!user) {
            throw ApiError.unauthorized('Invalid email or password');
        }

        // Verify password
        const isPasswordValid = await user.comparePassword(credentials.password);
        if (!isPasswordValid) {
            throw ApiError.unauthorized('Invalid email or password');
        }

        // Generate token
        const token = this.generateToken(user);

        // Remove password from response
        const userObj = user.toObject();
        delete (userObj as any).password;

        return { user: userObj as IUserDocument, token };
    }

    private generateToken(user: IUserDocument): string {
        const payload: JWTPayload = {
            userId: (user as any)._id.toString(),
            email: user.email,
            role: user.role,
        };

        return jwt.sign(payload, this.jwtSecret, { expiresIn: this.jwtExpiresIn } as jwt.SignOptions);
    }

    verifyToken(token: string): JWTPayload {
        try {
            return jwt.verify(token, this.jwtSecret) as JWTPayload;
        } catch (error) {
            throw ApiError.unauthorized('Invalid or expired token');
        }
    }
}

export default new AuthService();
