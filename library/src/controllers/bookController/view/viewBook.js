import mongoose from 'mongoose';
import config from '../../../config/index.js';
import Book from '../../../models/Book.js';

const { MICROSERVICE_URL } = config;

export const renderBookById = async(req, res) => {
  const { id } = req.params;
  const { increment } = req.query;

  // Если юзер введёт некорректный id в адресной строке:
  if (!mongoose.isValidObjectId(id)) {
    res.status(404);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Книга для просмотра не найдена - некорректный id',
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
      message: 'Книга для просмотра не найдена',
    });
    return;
  }

  // защита от накрутки - query-параметр придёт ТОЛЬКО, если был переход со страницы списка книг:
  if (increment) {
    try {
      await fetch(`${MICROSERVICE_URL}/counter/${id}/incr`, {
        method: 'POST',
      });
    } catch (err) {
      console.error('Counter service error:', err);
    }

    // убираем query-параметр, который был флагом для увеличения счетчика:
    res.redirect(`/books/${id}`);
    return;
  }

  res.render('books/view', {
    title: `Книга: ${book.title}`,
    book,
  });
};
