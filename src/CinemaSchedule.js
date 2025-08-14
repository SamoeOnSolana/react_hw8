import React from 'react';

function CinemaSchedule() {
  const movies = [
    {
      id: 1,
      title: "Месники Фінал",
      description: "епічна битва за долю Всесвіту. Найсильніші герої Землі об'єднуються проти найпотужнішого ворога",
      poster: "https://via.placeholder.com/300x450/FF6B6B/FFFFFF?text=Месники",
      sessions: [
        { time: "10:00", hall: "Зал 1", price: "120 грн" },
        { time: "13:30", hall: "Зал 2", price: "120 грн" },
        { time: "17:00", hall: "Зал 1", price: "140 грн" },
        { time: "20:30", hall: "Зал 3", price: "160 грн" }
      ]
    },
    {
      id: 2,
      title: "зоряні війни: Пробудження Сили",
      description: "трилогія легендарної серии фільмів про космічні пригоди та битву між світлом та темрявою",
      poster: "https://via.placeholder.com/300x450/4ECDC4/FFFFFF?text=Зоряні+Війни",
      sessions: [
        { time: "11:15", hall: "Зал 2", price: "130 грн" },
        { time: "14:45", hall: "Зал 1", price: "130 грн" },
        { time: "18:15", hall: "Зал 3", price: "150 грн" },
        { time: "21:45", hall: "Зал 2", price: "170 грн" }
      ]
    },
    {
      id: 3,
      title: "Форсаж 9",
      description: "Швидкість, адреналін та небезпечні перегони. Домінік Торетто знову за кермом.",
      poster: "https://via.placeholder.com/300x450/45B7D1/FFFFFF?text=Форсаж+9",
      sessions: [
        { time: "12:00", hall: "Зал 3", price: "110 грн" },
        { time: "15:30", hall: "Зал 2", price: "110 грн" },
        { time: "19:00", hall: "Зал 1", price: "130 грн" },
        { time: "22:30", hall: "Зал 3", price: "150 грн" }
      ]
    }
  ];
  return (
    <div>
      <h2>завдання 1</h2>
      <h3 style={{ textAlign: 'center', color: '#d32f2f' }}>Розклад кінотеатру "Космос"</h3>
      
      {movies.map(movie => (
        <div key={movie.id} style={{ 
          border: '2px solid #f44336', 
          borderRadius: '15px', 
          marginBottom: '30px',
          backgroundColor: '#fff',
          overflow: 'hidden',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <div style={{ flex: '0 0 300px', padding: '20px' }}>
              <img 
                src={movie.poster} 
                alt={movie.title} 
                style={{ 
                  width: '100%', 
                  height: 'auto',
                  borderRadius: '10px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} 
              />
            </div>
            
            <div style={{ flex: '1', padding: '20px', minWidth: '300px' }}>
              <h4 style={{ 
                color: '#d32f2f', 
                marginTop: '0', 
                fontSize: '1.5em',
                borderBottom: '2px solid #f44336',
                paddingBottom: '10px'
              }}>
                {movie.title}
              </h4>
              
              <p style={{ 
                color: '#666', 
                lineHeight: '1.6',
                marginBottom: '20px'
              }}>
                {movie.description}
              </p>
              
              <h5 style={{ color: '#1976d2', marginBottom: '15px' }}>Сеанси:</h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                {movie.sessions.map((session, index) => (
                  <div key={index} style={{ 
                    backgroundColor: '#e3f2fd', 
                    padding: '12px', 
                    borderRadius: '8px',
                    border: '1px solid #2196F3',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontWeight: 'bold', color: '#1976d2' }}>{session.time}</div>
                    <div style={{ color: '#666', fontSize: '0.9em' }}>{session.hall}</div>
                    <div style={{ color: '#4caf50', fontWeight: 'bold' }}>{session.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default CinemaSchedule; 