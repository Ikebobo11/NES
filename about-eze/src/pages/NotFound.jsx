import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      color: 'white',
      textAlign: 'center',
      gap: '1rem'
    }}>
      <h1 style={{ fontSize: '6rem', margin: 0 }}>404</h1>
      <p style={{ fontSize: '1.5rem' }}>Page not found</p>
      <Link to="/" style={{ color: '#a855f7', textDecoration: 'underline' }}>
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;