import mongoose from 'mongoose';
import { sendSuccess, sendError } from '../../../utils/response.js';
import Book from '../../../models/Book.js';

// бизнес-логика - удаление книги по её id:
export const deleteBookById = async(req, res, next) => {
  const { id } = req.params;

  // Если ввести некорректный id в запросе:
  if (!mongoose.isValidObjectId(id)) {
    sendError(res, 404, 'Книга для удаления не найдена - некорректный id');
    return;
  }

  try {
    const removedBook = await Book.findByIdAndDelete(id);

    if (!removedBook) {
      const error = new Error('Code: 404. Книга не найдена.');
      error.status = 404; // 404 - Not Found
      next(error); // передаём ошибку в errorHandler
      return;
    }

    sendSuccess(res, 200, 'Книга удалена'); // 200 - Ok
  } catch {
    sendError(res, 500, 'Не удалось удалить книгу - проблема с MongoDB');
  }
};
