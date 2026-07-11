import mongoose from 'mongoose';
import Book, { EMPTY } from '../../../models/Book.js';

export const renderUpdateBook = async(req, res) => {
  const { id } = req.params;

  // Если юзер введёт некорректный id в адресной строке:
  if (!mongoose.isValidObjectId(id)) {
    res.status(404);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Книга для обновления не найдена - некорректный id',
    });
    return;
  }

  let book;

  try {
    book = await Book.findById(id);
  } catch {
    res.status(500);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Не удалось получить книгу - проблема с MongoDB',
    });
    return;
  }

  if (!book) {
    res.status(404);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Книга не найдена',
    });
    return;
  }

  // создаём объект книги для отображения в форме:
  const bookObj = book.toObject();

  Object.keys(bookObj).forEach((key) => {
    if (bookObj[key] === EMPTY) {
      bookObj[key] = '';
    }
  });

  res.render('books/update', {
    title: `Редактировать книгу: ${book.title}`,
    book: bookObj,
    currentUrl: req.get('Referer') || '/books', // передаём текущий url для возврата на него
  });
};
