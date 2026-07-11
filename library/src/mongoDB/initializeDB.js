import Book from '../models/Book.js';

export const initializeMongoDB = async() => {
  // блок try-catch здесь не юзаем, т.к. ошибка всё равно отловится в server.js:
  const count = await Book.countDocuments();

  if (count > 0) {
    return;
  }

  // для демонстрации работы проекта добавляем мóковые данные в БД, если она была пуста:
  await Book.insertMany(
    Array.from({ length: 5 }, (_, i) => ({
      title: `Книга #${i + 1}`,
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. ' +
        'Delectus modi similique eum reiciendis eaque! Aut, debitis? ' +
        'Vel vero fugit impedit nobis incidunt, facilis minus, voluptas ullam illo quod totam.',
      authors: `автор #${i + 1}`,
      favorite: `закладка #${i + 1}`,
      fileCover: `обложка #${i + 1}`,
      fileName: `имя файла #${i + 1}`,
      fileBook: 'test.pdf',
    })),
  );
};
