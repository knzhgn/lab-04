import { useState } from 'react';
import AddArticle from './AddArticle';
import ArticleList from './ArticleList';

function App() {
  // Состояние для хранения массива статей (Task 1)
  const [articles, setArticles] = useState([
    { id: 1, title: "React Fundamentals", summary: "Learn about JSX and Components." }
  ]);
  
  // Состояния для полей ввода (Task 1)
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');

  // Функция добавления новой статьи (Task 1)
  const onClickAdd = () => {
    if (!title || !summary) return; // Простая валидация
    const newArticle = { id: Date.now(), title, summary };
    setArticles([...articles, newArticle]);
    setTitle(''); // Очистка полей
    setSummary('');
  };

  // Функция удаления статьи (Task 3)
  const onClickRemove = (id: number) => {
    setArticles(articles.filter(article => article.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Article Manager</h1>
      
      {/* Используем извлеченный компонент формы (Task 2) */}
      <AddArticle 
        name="Add New Article"
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary={(e) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
      />
      
      <hr />

      {/* Используем извлеченный компонент списка (Task 3) */}
      <ArticleList 
        articles={articles} 
        onClickRemove={onClickRemove} 
      />
      
      {/* Комментарий для Lab 4.2: Рефакторинг позволил ArticleItem 
          самостоятельно управлять своим состоянием открытия (isOpened). */}
    </div>
  );
}

export default App;