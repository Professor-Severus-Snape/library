import Book, { EMPTY } from '../../../models/Book.js';

export const addBook = async(req, res) => {
  const { title, description, authors, favorite } = req.body;

  // название книги - обязательно:
  if (!title.trim()) {
    res.status(400);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Название книги обязательно для заполнения',
    });
    return;
  }

  // файл книги тоже обязателен:
  if (!req.file) {
    res.status(400);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Файл книги не был загружен',
    });
    return;
  }

  // Работа с MongoDB:
  try {
    await Book.create({
      title: title.trim(),
      description: description.trim() || EMPTY,
      authors: authors.trim() || EMPTY,
      favorite: favorite.trim() || EMPTY,
      fileBook: req.file.filename,
    });

    res.redirect('/books');
  } catch {
    res.status(500);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Не удалось сохранить книгу',
    });
  }
};
