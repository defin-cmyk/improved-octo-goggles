function deepCopy(obj, visited = new WeakMap()) {
  // 1. Обработка примитивов, null и функций
  // (Функции в JS обычно копируются по ссылке, так как они неизменяемы в контексте логики)
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // 2. Предотвращение бесконечной рекурсии при циклических ссылках
  if (visited.has(obj)) {
    return visited.get(obj);
  }

  // 3. Обработка специальных объектов (Date, RegExp)
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);

  // 4. Обработка Map и Set
  if (obj instanceof Set) {
    const copy = new Set();
    visited.set(obj, copy);
    obj.forEach(val => copy.add(deepCopy(val, visited)));
    return copy;
  }
  if (obj instanceof Map) {
    const copy = new Map();
    visited.set(obj, copy);
    obj.forEach((val, key) => copy.set(deepCopy(key, visited), deepCopy(val, visited)));
    return copy;
  }

  // 5. Создание основы: сохраняем прототип исходного объекта
  const copy = Array.isArray(obj) ? [] : Object.create(Object.getPrototypeOf(obj));
  
  // Регистрируем объект в WeakMap до начала копирования вложенных свойств
  visited.set(obj, copy);

  // 6. Копирование свойств, включая Symbols и неперечисляемые свойства
  Reflect.ownKeys(obj).forEach(key => {
    copy[key] = deepCopy(obj[key], visited);
  });

  return copy;
}