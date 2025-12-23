import { useState } from 'react';
import WithoutActivity from './examples/WithoutActivity';
import WithActivity from './examples/WithActivity';
import './App.css';

function App() {
  const [demoMode, setDemoMode] = useState<'without' | 'with'>('without');

  return (
    <div className="container">
      <h1>React Activity API Demo</h1>

      <div className="controls">
        <button
          className={demoMode === 'without' ? 'active' : ''}
          onClick={() => setDemoMode('without')}
        >
          ❌ Without Activity
        </button>
        <button
          className={demoMode === 'with' ? 'active' : ''}
          onClick={() => setDemoMode('with')}
        >
          ✅ With Activity
        </button>
      </div>

      <div className="demo-area">
        {demoMode === 'without' ? <WithoutActivity /> : <WithActivity />}
      </div>

      <div className="info">
        <p>Switch between the demos to see the difference in component lifecycle.</p>
      </div>
    </div>
  );
}

export default App;
