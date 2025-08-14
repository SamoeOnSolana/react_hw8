import React from 'react';

function CitiesInfo() {
  const country = {
    name: "Україна",
    capital: "Київ",
    population: "44,134,693",
    area: "603,550 км²",
    description: "Україна - найбільша країна Європи, розташована в східній частині континенту. Має багату історію, культуру та природні ресурси."
  };

  const cities = [
    {
      id: 1,
      name: "Київ",
      description: "Столиця України, місто-герой. Один з найстаріших міст Східної Європи з багатою історією та культурною спадщиною.",
      coatOfArms: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Coat_of_Arms_of_Kyiv.svg/200px-Coat_of_Arms_of_Kyiv.svg.png",
      population: "2,952,301",
      area: "839 км²",
      founded: "482 рік"
    },
    {
      id: 2,
      name: "Луганськ",
      description: "Місто в східній частині України, важливий промисловий та освітній центр з багатою історією розвитку.",
      coatOfArms: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Coat_of_Arms_of_Luhansk.svg/200px-Coat_of_Arms_of_Luhansk.svg.png",
      population: "401,297",
      area: "257 км²",
      founded: "1795 рік"
    },
    {
      id: 3,
      name: "Одеса",
      description: "Морська столиця України, важливий портовий місто з унікальною архітектурою та культурним життям.",
      coatOfArms: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Coat_of_Arms_of_Odesa.svg/200px-Coat_of_Arms_of_Odesa.svg.png",
      population: "1,017,699",
      area: "162.4 км²",
      founded: "1794 рік"
    },
    {
      id: 4,
      name: "Дніпро",
      description: "Місто на річці Дніпро, важливий промисловий та культурний центр центральної України.",
      coatOfArms: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Coat_of_Arms_of_Dnipro.svg/200px-Coat_of_Arms_of_Dnipro.svg.png",
      population: "980,948",
      area: "409.7 км²",
      founded: "1776 рік"
    },
    {
      id: 5,
      name: "Львів",
      description: "Культурна столиця України, місто з багатою історією, унікальною архітектурою та культурними традиціями.",
      coatOfArms: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Coat_of_Arms_of_Lviv.svg/200px-Coat_of_Arms_of_Lviv.svg.png",
      population: "717,273",
      area: "182 км²",
      founded: "1256 рік"
    }
  ];

  return (
    <div>
      <h2>завдання 3</h2>
      
      <div style={{ 
        backgroundColor: '#fff3e0', 
        padding: '25px', 
        borderRadius: '15px', 
        marginBottom: '30px',
        border: '3px solid #FF9800',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#e65100', marginTop: '0', fontSize: '2em' }}>🏛️ {country.name}</h3>
        <p style={{ fontSize: '1.1em', color: '#666', marginBottom: '15px' }}>
          <strong>Столиця:</strong> {country.capital} | 
          <strong> Населення:</strong> {country.population} | 
          <strong> Площа:</strong> {country.area}
        </p>
        <p style={{ color: '#333', lineHeight: '1.6' }}>{country.description}</p>
      </div>

      <h3 style={{ textAlign: 'center', color: '#388e3c', marginBottom: '25px' }}>🏙️ Міста України</h3>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '25px' 
      }}>
        {cities.map(city => (
          <div key={city.id} style={{ 
            border: '2px solid #4CAF50', 
            borderRadius: '15px',
            backgroundColor: '#fff',
            overflow: 'hidden',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}>
            <div style={{ 
              backgroundColor: '#4CAF50', 
              color: 'white', 
              padding: '20px',
              textAlign: 'center'
            }}>
              <h4 style={{ margin: '0', fontSize: '1.5em' }}>{city.name}</h4>
            </div>
            
            <div style={{ padding: '20px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '20px',
                marginBottom: '20px'
              }}>
                <img 
                  src={city.coatOfArms} 
                  alt={`Герб міста ${city.name}`} 
                  style={{ 
                    width: '80px', 
                    height: '80px',
                    borderRadius: '10px',
                    border: '2px solid #4CAF50',
                    objectFit: 'contain'
                  }} 
                />
                
                <div style={{ flex: '1' }}>
                  <p style={{ 
                    color: '#666', 
                    lineHeight: '1.6',
                    margin: '0 0 15px 0'
                  }}>
                    {city.description}
                  </p>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '10px',
                    fontSize: '0.9em'
                  }}>
                    <div><strong>Населення:</strong> {city.population}</div>
                    <div><strong>Площа:</strong> {city.area}</div>
                    <div><strong>Засновано:</strong> {city.founded}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CitiesInfo;

