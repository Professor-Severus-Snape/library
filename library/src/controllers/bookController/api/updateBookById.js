import mongoose from 'mongoose';
import { sendSuccess, sendError } from '../../../utils/response.js';
import Book, { EMPTY } from '../../../models/Book.js';

// бизнес-логика - изменение данных о книге по её id:
export const updateBookById = async(req, res, next) => {
  const { id } = req.params;

  // Если ввести некорректный id в запросе:
  if (!mongoose.isValidObjectId(id)) {
    sendError(res, 404, 'Книга для удаления не найдена - некорректный id');
    return;
  }

  let book;

  try {
    book = await Book.findById(id);
  } catch {
    sendError(res, 500, 'Не удалось найти книгу - проблема с MongoDB');
    return;
  }

  if (!book) {
    const error = new Error('Code: 404. Книга не найдена.');
    error.status = 404; // 404 - Not Found
    next(error); // передаём ошибку в errorHandler
    return;
  }

  // объект с полями, которые нужно обновить:
  const newData = { ...req.body };

  // если multer загрузил новый файл книги, то обновляем свойство fileBook:
  if (req.file) {
    newData.fileBook = req.file.filename;
  }

  const bookProperties = [
    'title',
    'description',
    'authors',
    'favorite',
    'fileCover',
    'fileName',
    'fileBook',
  ];

  // обновляем только существующие поля:
  bookProperties.forEach((property) => {
    if (!(property in newData)) {
      return;
    }

    if (typeof newData[property] !== 'string') {
      return;
    }

    const newValue = newData[property].trim();

    book[property] = newValue || (property === 'title' ? book.title : EMPTY);
  });

  // обновляем данные книги:
  try {
    await book.save();
  } catch {
    sendError(res, 500, 'Не удалось обновить книгу - проблема с MongoDB');
    return;
  }

  sendSuccess(res, 200, book); // 200 - Ok
};
