import { Model, Document, UpdateQuery } from 'mongoose';

// FilterQuery type for Mongoose 9
type FilterQuery<T> = {
    [P in keyof T]?: T[P] | { $regex?: string; $options?: string; $in?: T[P][]; $gte?: T[P]; $lte?: T[P] };
} & {
    $or?: Array<FilterQuery<T>>;
    $and?: Array<FilterQuery<T>>;
};

export abstract class BaseRepository<T extends Document> {
    protected model: Model<T>;

    constructor(model: Model<T>) {
        this.model = model;
    }

    async create(data: Partial<T>): Promise<T> {
        const document = new this.model(data);
        return document.save();
    }

    async findById(id: string): Promise<T | null> {
        return this.model.findById(id).exec();
    }

    async findOne(filter: Record<string, any>): Promise<T | null> {
        return this.model.findOne(filter).exec();
    }

    async findAll(filter: Record<string, any> = {}): Promise<T[]> {
        return this.model.find(filter).exec();
    }

    async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
        return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).exec();
    }

    async delete(id: string): Promise<T | null> {
        return this.model.findByIdAndDelete(id).exec();
    }

    async count(filter: Record<string, any> = {}): Promise<number> {
        return this.model.countDocuments(filter).exec();
    }

    async exists(filter: Record<string, any>): Promise<boolean> {
        const doc = await this.model.findOne(filter).lean().exec();
        return doc !== null;
    }
}
