import React from 'react';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '90vh' }}>
      <header style={{ 
        padding: 'var(--spacing-lg) 0', 
        borderBottom: '1px solid var(--border-color)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <h1 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Idea Muscle
        </h1>
      </header>
      
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        {children}
      </main>
      
      <footer style={{ 
        marginTop: 'var(--spacing-xl)', 
        paddingTop: 'var(--spacing-lg)', 
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem'
      }}>
        Daily Training v0.1
      </footer>
    </div>
  );
};

export default Layout;
