import { Document, Model } from 'mongoose';

export interface IUser {
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IUserDocument extends IUser, Document {
    comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserModel extends Model<IUserDocument> { }

export interface UserLoginDTO {
    email: string;
    password: string;
}

export interface UserRegisterDTO {
    name: string;
    email: string;
    password: string;
}

export interface JWTPayload {
    userId: string;
    email: string;
    role: string;
}
