import { Document } from 'mongoose';
export interface ICategory extends Document {
    name: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Category: import("mongoose").Model<ICategory, {}, {}, {}, Document<unknown, {}, ICategory, {}, import("mongoose").DefaultSchemaOptions> & ICategory & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICategory>;
//# sourceMappingURL=category.model.d.ts.map