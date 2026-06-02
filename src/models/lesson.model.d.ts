import { Document, Types } from 'mongoose';
export interface ILesson extends Document {
    name: string;
    categoryId: Types.ObjectId;
    order: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Lesson: import("mongoose").Model<ILesson, {}, {}, {}, Document<unknown, {}, ILesson, {}, import("mongoose").DefaultSchemaOptions> & ILesson & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILesson>;
//# sourceMappingURL=lesson.model.d.ts.map