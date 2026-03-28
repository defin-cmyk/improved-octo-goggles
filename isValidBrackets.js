/**
 * Функция для проверки валидности последовательности скобок.
 * Использует структуру данных "Стек" для обеспечения сложности O(n).
 * 
 * @param {string} s - Строка, состоящая из символов (), [], {}
 * @returns {boolean} - true, если последовательность правильная
 */
function isValid(s) {
  // Если строка пустая, по условию она валидна
  if (s.length === 0) return true;
  
  // Если количество символов нечетное, пара точно не соберется
  if (s.length % 2 !== 0) return false;

  const stack = [];
  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{'
  };

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    // Если текущий символ — закрывающая скобка
    if (pairs[char]) {
      // Достаем последний элемент из стека
      const topElement = stack.length > 0 ? stack.pop() : '#';
      
      // Если тип открывающей скобки не совпадает с текущей закрывающей
      if (pairs[char] !== topElement) {
        return false;
      }
    } else {
      // Если открывающая скобка — кладем её в стек
      stack.push(char);
    }
  }

  // Если в стеке ничего не осталось, значит все скобки закрыты корректно
  return stack.length === 0;
}

// Примеры использования (Unit-тесты)
const testCases = [
  { input: "()", expected: true },
  { input: "()[]{}", expected: true },
  { input: "(]", expected: false },
  { input: "([)]", expected: false },
  { input: "{[]}", expected: true },
  { input: "", expected: true }
];

testCases.forEach(({ input, expected }, index) => {
  const result = isValid(input);
  console.log(`Test ${index + 1}: ${input} => ${result} (Expected: ${expected}) | ${result === expected ? '✅' : '❌'}`);
});

// Экспорт для возможности использования в других файлах (Node.js)
if (typeof module !== 'undefined') {
  module.exports = isValid;
}
