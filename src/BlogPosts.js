import React from 'react';

function BlogPosts() {
  const posts = [
    {
      id: 1,
      title: "Як створити React додаток з нуля",
      content: "React - це потужна JavaScript бібліотека для створення користувацьких інтерфейсів. У цій статті ми розглянемо основні кроки створення React додатку, налаштування середовища розробки та перші компоненти. Ви дізнаєтесь про JSX, компоненти, стан та життєвий цикл React додатків.",
      publishDate: "15 серпня 2024",
      tags: ["React", "JavaScript", "Веб-розробка", "Frontend"]
    },
    {
      id: 2,
      title: "Основи CSS Grid та Flexbox",
      content: "Сучасний CSS надає потужні інструменти для створення гнучких та адаптивних макетів. CSS Grid та Flexbox дозволяють легко створювати складні компоновки без використання float або position. У цій статті ми розберемо основні концепції та практичні приклади використання цих технологій.",
      publishDate: "12 серпня 2024",
      tags: ["CSS", "Grid", "Flexbox", "Дизайн"]
    },
    {
      id: 3,
      title: "Оптимізація продуктивності веб-додатків",
      content: "Продуктивність веб-додатків критично важлива для успіху проекту. Повільні сайти відштовхують користувачів та погіршують SEO. У цій статті ми розглянемо основні техніки оптимізації: мінімізацію файлів, лазіне завантаження, оптимізацію зображень та кешування.",
      publishDate: "10 серпня 2024",
      tags: ["Продуктивність", "Оптимізація", "SEO", "UX"]
    },
    {
      id: 4,
      title: "Введення в TypeScript",
      content: "TypeScript - це надмножина JavaScript, яка додає статичну типізацію та сучасні можливості мови програмування. Це дозволяє виявляти помилки на етапі компіляції та створювати більш надійний код. У статті ми розберемо основні типи, інтерфейси та класи TypeScript.",
      publishDate: "8 серпня 2024",
      tags: ["TypeScript", "JavaScript", "Типізація", "Програмування"]
    }
  ];

  return (
    <div>
      <h2>завдання 2</h2>
      <h3 style={{ textAlign: 'center', color: '#1976d2' }}>Блог про веб-розробку</h3>
      
      {posts.map(post => (
        <div key={post.id} style={{ 
          border: '2px solid #2196F3', 
          borderRadius: '15px', 
          marginBottom: '30px',
          backgroundColor: '#fff',
          padding: '25px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
        }}>
          <h4 style={{ 
            color: '#1976d2', 
            marginTop: '0', 
            fontSize: '1.8em',
            borderBottom: '2px solid #2196F3',
            paddingBottom: '15px',
            marginBottom: '20px'
          }}>
            {post.title}
          </h4>
          
          <div style={{ 
            backgroundColor: '#f5f5f5', 
            padding: '15px', 
            borderRadius: '8px',
            marginBottom: '20px',
            lineHeight: '1.7',
            color: '#333'
          }}>
            <p style={{ margin: '0' }}>{post.content}</p>
          </div>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <div style={{ 
              backgroundColor: '#e3f2fd', 
              padding: '8px 15px', 
              borderRadius: '20px',
              border: '1px solid #2196F3',
              color: '#1976d2',
              fontWeight: 'bold'
            }}>
              📅 {post.publishDate}
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {post.tags.map((tag, index) => (
                <span key={index} style={{ 
                  backgroundColor: '#4caf50', 
                  color: 'white', 
                  padding: '6px 12px', 
                  borderRadius: '15px',
                  fontSize: '0.9em',
                  fontWeight: 'bold'
                }}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogPosts;
