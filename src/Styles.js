/*
Создайте функции:
   hasClass(elem, elemСlass),
   addClass(elem, elemСlass),
   removeClass(elem, elemСlass),
   toggleClass(elem, elemСlass),
которые позволяют проверить, есть ли у элемента заданный CSS-класс, добавить к нему CSS-класс, удалить CSS-класс и переключить CSS-класс.

В функции передаются 2 параметра:
   elem - DOM-элемент, который проверяется,
   elemСlass - название класса, которое проверяется.
*/

// 1. Проверка наличия класса (возвращает true/false)
export function hasClass(elem, elemClass) {
    return elem.classList.contains(elemClass);
}

// 2. Добавление класса (ничего не возвращает)
export function addClass(elem, elemClass) {
    elem.classList.add(elemClass);
}

// 3. Удаление класса (ничего не возвращает)
export function removeClass(elem, elemClass) {
    elem.classList.remove(elemClass);
}

// 4. Переключение класса (ничего не возвращает)
export function toggleClass(elem, elemClass) {
    elem.classList.toggle(elemClass);
}
