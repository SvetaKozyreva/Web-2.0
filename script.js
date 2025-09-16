// Функція для обчислень
        function calculate(operation) {
            const num1 = parseFloat(document.getElementById('num1').value);
            const num2 = parseFloat(document.getElementById('num2').value);
            const resultDiv = document.getElementById('result');

            // Перевірка на правильність чисел
            if (isNaN(num1) || isNaN(num2)) {
                resultDiv.textContent = "Введіть коректні числа!";
                resultDiv.classList.add('error');
                return;
            }

            resultDiv.classList.remove('error');
            let result;
            if (operation === 'sum') {
                result = num1 + num2;
                resultDiv.textContent = `Сума: ${result}`;
            } else if (operation === 'subtract') {
                result = num1 - num2;
                resultDiv.textContent = `Різниця: ${result}`;
            }
        }