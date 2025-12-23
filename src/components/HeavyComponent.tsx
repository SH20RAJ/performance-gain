import { useEffect, useState, Suspense, use } from 'react';

// Helper component that suspends
function AsyncInfo({ dataPromise }: { dataPromise: Promise<string> }) {
  const data = use(dataPromise);
  return (
    <div style={{
      marginTop: '10px',
      padding: '10px',
      background: '#dcfce7',
      borderRadius: '6px',
      color: '#166534',
      fontWeight: 'bold'
    }}>
      ✅ {data}
    </div>
  );
}

export default function HeavyComponent() {
  const [count, setCount] = useState(0);

  // STATE: Async Data Promise (starts fetching on creation)
  const [dataPromise] = useState(() => {
    console.log('📡 STARTING ASYNC FETCH...');
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        console.log('⚡️ ASYNC DATA RESOLVED');
        resolve('API Data Loaded');
      }, 3000); // 3 seconds delay
    });
  });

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

      <Suspense fallback={
        <p style={{
          marginTop: '10px',
          padding: '10px',
          background: '#f3f4f6',
          borderRadius: '6px',
          color: '#666',
          animation: 'pulse 1.5s infinite'
        }}>
          ⏳ Loading Async Data...
        </p>
      }>
        <AsyncInfo dataPromise={dataPromise} />
      </Suspense>

      <p style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>
        // Open your console to see my life cycle logs!
      </p>
    </div>
  );
}
