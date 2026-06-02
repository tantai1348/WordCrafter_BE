import { Schema, model, Document, Types } from 'mongoose';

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

const AnswerSchema = new Schema<IAnswer>({
  content: {
    type: String,
    required: [true, 'Answer content is required'],
    trim: true,
  },
  order: {
    type: Number,
    required: [true, 'Answer order is required'],
  },
  isDistractor: {
    type: Boolean,
    default: false,
  },
});

const QuestionSchema = new Schema<IQuestion>(
  {
    lessonId: {
      type: Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'Lesson ID is required'],
    },
    imageURL: {
      type: String,
      required: [true, 'Image URL is required'],
    },
    imagePublicId: {
      type: String,
    },
    instruction: {
      type: String,
      default: '',
    },
    correctSentence: {
      type: String,
      required: [true, 'Correct sentence is required'],
      trim: true,
    },
    answers: {
      type: [AnswerSchema],
      validate: {
        validator: function (val: IAnswer[]) {
          return val && val.length > 0;
        },
        message: 'A question must have at least one answer word.',
      },
    },
  },
  {
    timestamps: true,
  }
);

export const Question = model<IQuestion>('Question', QuestionSchema);
export { AnswerSchema };
