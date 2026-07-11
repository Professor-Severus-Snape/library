import mongoose from 'mongoose';

export const EMPTY = 'нет данных';

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      default: EMPTY,
    },
    description: {
      type: String,
      default: EMPTY,
    },
    authors: {
      type: String,
      default: EMPTY,
    },
    favorite: {
      type: String,
      default: EMPTY,
    },
    fileCover: {
      type: String,
      default: EMPTY,
    },
    fileName: {
      type: String,
      default: EMPTY,
    },
    fileBook: {
      type: String,
      default: EMPTY,
    },
  },
  // доп. настройки:
  {
    timestamps: true, // добавляет поля 'createdAt' и 'updatedAt' вида '2026-07-11T10:00:00'
    toObject: { virtuals: true }, // метод .toObject() для Mongoose Document добавит вирт. поле 'id'
    toJSON: { virtuals: true }, // JSON.stringify() и res.json() добавят виртуальное поле 'id'
  },
);

export default mongoose.model('Book', bookSchema);

// _id: ObjectId("6a52502158a42f9d7b6f0dbc") - стандартное поле
//  id: "6a52502158a42f9d7b6f0dbc"           - виртуальное (вычисляемое) поле
