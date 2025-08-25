import React from 'react';

function Card({ title, description, image, tags }) {
  return (
    <div style={{
      width: '400px',
      padding: '30px',
      borderRadius: '20px',
      backgroundColor: 'black',
      color: 'white',
      boxShadow: '0 8px 16px rgba(255,255,255,0.1)',
      overflow: 'hidden'
    }}>
      <img 
        src={image}
        alt={title}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '12px',
          marginBottom: '20px',
          filter: 'grayscale(100%)' // makes image black & white
        }}
      />
      <h3 style={{ 
        fontSize: '24px',
        marginBottom: '15px',
        fontWeight: '600'
      }}>{title}</h3>
      <p style={{ 
        color: '#757575ff',
        lineHeight: '1.6',
        marginBottom: '20px'
      }}>{description}</p>
      <div style={{
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        {tags.map((tag, index) => (
          <span
            key={index}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: 'white',
              color: 'black',
              fontSize: '14px'
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <Card 
        title="Web Development"
        description="Building sleek and responsive websites and web applications using React and modern JavaScript."
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
        tags={["React", "JavaScript"]}
      />
      <Card 
        title="Photography"
        description="Capturing timeless moments through the lens with a focus on minimalism and detail."
        image="https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0"
        tags={["Black & White", "Creative"]}
      />
    </div>
  );
}

export default App;
