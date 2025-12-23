import { useState, Activity } from 'react';
import HeavyComponent from '../components/HeavyComponent';

export default function WithActivity() {
    const [show, setShow] = useState(true);

    return (
        <div style={{ padding: '20px' }}>
            <h3>Case 2: With Activity (New)</h3>

            <div style={{ marginBottom: '20px' }}>
                <button onClick={() => setShow(!show)}>
                    {show ? 'Hide (Deactivate)' : 'Show (Activate)'}
                </button>
            </div>

            {/* 
        Activity moves the component differently:
        - mode="visible": Runs normally
        - mode="hidden":  Freezes the component (no updates, no effects)
        BUT state is preserved!
      */}
            <Activity mode={show ? 'visible' : 'hidden'}>
                <HeavyComponent />
            </Activity>

            {!show && (
                <p style={{ color: '#888' }}>
                    Component is hidden but ALIVE. State is preserved. <br />
                    Check console: No "UNMOUNTED" log!
                </p>
            )}
        </div>
    );
}
