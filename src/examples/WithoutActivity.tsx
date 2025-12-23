import { useState } from 'react';
import HeavyComponent from '../components/HeavyComponent';

export default function WithoutActivity() {
    const [show, setShow] = useState(true);

    return (
        <div style={{ padding: '20px' }}>
            <h3>Case 1: Without Activity (Standard)</h3>

            <div style={{ marginBottom: '20px' }}>
                <button onClick={() => setShow(!show)}>
                    {show ? 'Hide Component' : 'Show Component'}
                </button>
            </div>

            {/* 
        Standard conditional rendering:
        When 'show' is false, the component is completely removed from the DOM.
        All state is lost.
      */}
            {show && <HeavyComponent />}

            {!show && (
                <p style={{ color: '#888' }}>
                    Component is unmounted. State is lost. <br />
                    Check console: You should see "UNMOUNTED".
                </p>
            )}
        </div>
    );
}
