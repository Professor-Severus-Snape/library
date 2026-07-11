import { sendSuccess, sendError } from '../../../utils/response.js';
import Book from '../../../models/Book.js';

// бизнес-логика - получение всего списка книг:
export const getAllBooks = async(_req, res) => {
  try {
    const books = await Book.find();
    sendSuccess(res, 200, books); // 200 - Ok
  } catch {
    sendError(res, 500, 'Не удалось получить список книг - проблема с MongoDB');
  }
};
