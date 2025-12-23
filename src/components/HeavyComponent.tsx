import { useEffect, useState } from 'react';

export default function HeavyComponent() {
  const [count, setCount] = useState(0);

  // LOG: Mount/Unmount
  useEffect(() => {
    console.log('🔵 HeavyComponent MOUNTED');
    
    return () => {
      console.log('🔴 HeavyComponent UNMOUNTED');
    };
  }, []);

  // LOG: Simulate heavy work
  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => {
        const next = c + 1;
        console.log(`⚡️ Working... pass ${next}`);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      border: '2px solid #ff4757',
      borderRadius: '8px',
      padding: '20px',
      background: '#fff1f2',
      color: '#333',
      maxWidth: '400px'
    }}>
      <h2>Heavy Component 🏋️‍♂️</h2>
      <p>I am doing expensive calculations...</p>
      
      <div style={{ 
        fontSize: '2rem', 
        fontWeight: 'bold',
        margin: '10px 0' 
      }}>
        Cycles: {count}
      </div>

      <p style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>
        // Open your console to see my life cycle logs!
      </p>
    </div>
  );
}
