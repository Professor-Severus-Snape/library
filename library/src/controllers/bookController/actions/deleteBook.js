import mongoose from 'mongoose';
import Book from '../../../models/Book.js';

export const deleteBook = async(req, res) => {
  const { id } = req.params;

  // Если юзер введёт некорректный id в адресной строке:
  if (!mongoose.isValidObjectId(id)) {
    res.status(404);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Книга для удаления не найдена - некорректный id',
    });
    return;
  }

  try {
    const removed = await Book.findByIdAndDelete(id);

    if (!removed) {
      res.status(404);
      res.render('books/404', {
        layout: false, // отключаем дефолтный layout для ошибок
        message: 'Книга для удаления не найдена',
      });
      return;
    }

    res.redirect('/books');
  } catch {
    res.status(500);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Не удалось удалить книгу - проблема с MongoDB',
    });
  }
};
