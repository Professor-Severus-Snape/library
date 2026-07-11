import mongoose from 'mongoose';
import Book, { EMPTY } from '../../../models/Book.js';

export const updateBook = async(req, res) => {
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

  let bookToUpdate;

  try {
    bookToUpdate = await Book.findById(id);
  } catch {
    res.status(500);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Не удалось найти книгу для обновления - проблема с MongoDB',
    });
    return;
  }

  if (!bookToUpdate) {
    res.status(404);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Книга для обновления не найдена',
    });
    return;
  }

  // объект с полями, которые нужно обновить:
  const newData = { ...req.body };

  // если multer загрузил файл — обновляем fileBook:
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

    bookToUpdate[property] = newValue || (property === 'title' ? bookToUpdate.title : EMPTY);
  });

  // обновляем данные книги:
  try {
    await bookToUpdate.save();
  } catch {
    res.status(500);
    res.render('books/404', {
      layout: false, // отключаем дефолтный layout для ошибок
      message: 'Не удалось обновить книгу - проблема с MongoDB',
    });
    return;
  }

  // считываем value из скрытого input[name="redirectTo"]:
  const redirectTo = req.body.redirectTo || '/books';
  res.redirect(redirectTo); // редирект на переданный URL
};
