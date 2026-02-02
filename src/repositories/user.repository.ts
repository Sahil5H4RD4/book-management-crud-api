import { BaseRepository } from './base.repository';
import UserModel from '../models/user.model';
import { IUserDocument } from '../interfaces/user.interface';

class UserRepository extends BaseRepository<IUserDocument> {
    constructor() {
        super(UserModel);
    }

    async findByEmail(email: string): Promise<IUserDocument | null> {
        return this.model.findOne({ email }).select('+password').exec();
    }

    async findByEmailWithoutPassword(email: string): Promise<IUserDocument | null> {
        return this.findOne({ email });
    }

    async emailExists(email: string): Promise<boolean> {
        return this.exists({ email });
    }
}

export default new UserRepository();
