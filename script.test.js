const { test } = require('node:test');
const assert = require('node:assert');

const { Book, EBook } = require('./scripts.js');

// ---------- Book ----------

test('Book: конструктор сохраняет название и автора', () => {
    const book = new Book('Война и мир', 'Лев Толстой');
    assert.strictEqual(book.title, 'Война и мир');
    assert.strictEqual(book.author, 'Лев Толстой');
});

test('Book: getInfo() возвращает название и автора', () => {
    const book = new Book('Война и мир', 'Лев Толстой');
    assert.strictEqual(book.getInfo(), 'Война и мир — Лев Толстой');
});

test('Book: changeTitle() изменяет название книги', () => {
    const book = new Book('Война и мир', 'Лев Толстой');
    book.changeTitle('Анна Каренина');
    assert.strictEqual(book.title, 'Анна Каренина');
});

// ---------- EBook ----------

test('EBook: наследуется от Book', () => {
    const ebook = new EBook('Война и мир', 'Лев Толстой', 'pdf');
    assert.ok(ebook instanceof Book);
});

test('EBook: конструктор сохраняет format и вызывает super()', () => {
    const ebook = new EBook('Война и мир', 'Лев Толстой', 'pdf');
    assert.strictEqual(ebook.title, 'Война и мир');
    assert.strictEqual(ebook.author, 'Лев Толстой');
    assert.strictEqual(ebook.format, 'pdf');
});

test('EBook: getFileName() возвращает название с форматом', () => {
    const ebook = new EBook('Война и мир', 'Лев Толстой', 'pdf');
    assert.strictEqual(ebook.getFileName(), 'Война и мир.pdf');
});

test('EBook: наследует методы Book (getInfo, changeTitle)', () => {
    const ebook = new EBook('Война и мир', 'Лев Толстой', 'epub');
    assert.strictEqual(ebook.getInfo(), 'Война и мир — Лев Толстой');

    ebook.changeTitle('Анна Каренина');
    assert.strictEqual(ebook.title, 'Анна Каренина');
    assert.strictEqual(ebook.getFileName(), 'Анна Каренина.epub');
});