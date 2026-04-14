import React from 'react';

export default function Footer() {
  // 4: Create a JSX element that displays the current year
  const currentYearElement = <span className="year-widget">© {new Date().getFullYear()}</span>;

  return (
    <footer className="footer">
      <div>{currentYearElement} AppSys Dashboard. All rights reserved.</div>
      <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>Built with React & Vite</div>
    </footer>
  );
}
