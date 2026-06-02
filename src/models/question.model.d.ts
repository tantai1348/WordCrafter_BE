import { Schema, Document, Types } from 'mongoose';
export interface IAnswer {
    content: string;
    order: number;
    isDistractor: boolean;
}
export interface IQuestion extends Document {
    lessonId: Types.ObjectId;
    imageURL: string;
    imagePublicId?: string;
    instruction?: string;
    correctSentence: string;
    answers: IAnswer[];
    createdAt: Date;
    updatedAt: Date;
}
declare const AnswerSchema: Schema<IAnswer, import("mongoose").Model<IAnswer, any, any, any, any, any, IAnswer>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IAnswer, Document<unknown, {}, IAnswer, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IAnswer & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    content?: import("mongoose").SchemaDefinitionProperty<string, IAnswer, Document<unknown, {}, IAnswer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IAnswer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    order?: import("mongoose").SchemaDefinitionProperty<number, IAnswer, Document<unknown, {}, IAnswer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IAnswer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    isDistractor?: import("mongoose").SchemaDefinitionProperty<boolean, IAnswer, Document<unknown, {}, IAnswer, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IAnswer & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
}, IAnswer>;
export declare const Question: import("mongoose").Model<IQuestion, {}, {}, {}, Document<unknown, {}, IQuestion, {}, import("mongoose").DefaultSchemaOptions> & IQuestion & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IQuestion>;
export { AnswerSchema };
//# sourceMappingURL=question.model.d.ts.map