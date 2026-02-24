import React, { useState } from 'react';

// Компонент формы регистрации (Lab 4.1)
const RegistrationForm = () => {
  // Task 1: Состояния для полей ввода [cite: 335]
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  // Task 1: Состояния для ошибок валидации [cite: 336]
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [ageError, setAgeError] = useState('');
  const [success, setSuccess] = useState(false);

  // Task 2: Функции валидации по правилам из PDF [cite: 350]
  const validateName = (val: string) => {
    if (!val) return 'Name is required'; // Обязательное поле [cite: 351]
    if (val.length < 2) return 'Minimum 2 characters'; // Минимум 2 символа [cite: 352]
    return '';
  };

  const validateEmail = (val: string) => {
    const regex = /^[\s@]+@[\s@]+\.[\s@]+$/; // Регулярное выражение из задания [cite: 354]
    if (!val) return 'Email is required';
    if (!regex.test(val)) return 'Invalid email format';
    return '';
  };

  const validateAge = (val: string) => {
    const num = Number(val);
    if (!val) return 'Age is required';
    if (isNaN(num) || num < 18) return 'Age must be 18 or older'; // Проверка возраста 18+ [cite: 355]
    return '';
  };

  // Task 3: Обработчик отправки формы [cite: 363]
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Предотвращаем стандартное поведение браузера [cite: 366]
    
    // Проверка всех полей перед отправкой [cite: 368]
    const nErr = validateName(name);
    const eErr = validateEmail(email);
    const aErr = validateAge(age);

    setNameError(nErr);
    setEmailError(eErr);
    setAgeError(aErr);

    if (!nErr && !eErr && !aErr) {
      setSuccess(true); // Успешная регистрация [cite: 370]
      // Сброс полей [cite: 372]
      setName(''); setEmail(''); setAge('');
    } else {
      setSuccess(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <form onSubmit={handleSubmit}>
        <h2>User Registration</h2>
        
        {/* Инпуты должны быть контролируемыми (value + onChange) [cite: 322] */}
        <div>
          <input 
            type="text" 
            placeholder="Name" 
            value={name} 
            onChange={(e) => { 
              setName(e.target.value); 
              setNameError(validateName(e.target.value)); // Валидация на изменении [cite: 357]
            }} 
          />
          {nameError && <p style={{ color: 'red' }}>{nameError}</p>}
        </div>

        <div>
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => { 
              setEmail(e.target.value); 
              setEmailError(validateEmail(e.target.value)); 
            }} 
          />
          {emailError && <p style={{ color: 'red' }}>{emailError}</p>}
        </div>

        <div>
          <input 
            type="number" 
            placeholder="Age" 
            value={age} 
            onChange={(e) => { 
              setAge(e.target.value); 
              setAgeError(validateAge(e.target.value)); 
            }} 
          />
          {ageError && <p style={{ color: 'red' }}>{ageError}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Условный рендеринг сообщения об успехе [cite: 374] */}
      {success && <p style={{ color: 'green' }}>Registration successful!</p>}
    </div>
  );
};

export default RegistrationForm;