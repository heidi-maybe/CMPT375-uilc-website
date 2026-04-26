'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full"> 
      <div
       
        className={`
          rounded-xl bg-[var(--color-gray-50)] 
          border-2 border-[var(--color-gray-300)] 
          p-8 
          overflow-hidden 
          transition-opacity duration-300
          ${loaded ? 'opacity-100' : 'opacity-0'}
        `}
          
      >
          <iframe
              src="https://uilc.dm.networkforgood.com/forms/296952?iframe=1"
              width="100%"
              height="275"
              style={{ 
                border: 0, 
                display: 'block',
                filter: 'contrast(1.1) brightness(0.90)', 
          }}
          title="UILC Newsletter Signup"
          onLoad={() => setLoaded(true)}
        />
      </div>

      {!loaded && (
        <div className="flex items-center justify-center h-48 text-[var(--color-gray-500)] text-sm">
          Loading signup form...
        </div>
      )}

      <p className="mt-4 text-xs text-[var(--color-gray-500)]">
        We respect your privacy. Unsubscribe at any time via the link in any
        email.
      </p>
    </div>
  );
}