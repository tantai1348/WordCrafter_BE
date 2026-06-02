import { Schema, model, Document, Types } from 'mongoose';

export interface ILesson extends Document {
  name: string;
  categoryId: Types.ObjectId;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LessonSchema = new Schema<ILesson>(
  {
    name: {
      type: String,
      required: [true, 'Lesson name is required'],
      trim: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category ID is required'],
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to avoid duplicate lesson names under the same category
LessonSchema.index({ name: 1, categoryId: 1 }, { unique: true });

export const Lesson = model<ILesson>('Lesson', LessonSchema);
