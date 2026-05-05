'use client';

import { useState, useEffect } from 'react';
import CookieConsent from 'react-cookie-consent';
import Cookies from 'js-cookie';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  functional: boolean;
}

export default function CookieConsentBanner() {
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Always true as these are essential
    analytics: false,
    functional: false,
  });

  const handleAcceptAll = () => {
    const allPreferences: CookiePreferences = {
      necessary: true,
      analytics: true,
      functional: true,
    };
    
    setPreferences(allPreferences);
    saveCookiePreferences(allPreferences);
  };

  const handleAcceptNecessary = () => {
    const necessaryOnly: CookiePreferences = {
      necessary: true,
      analytics: false,
      functional: false,
    };
    
    setPreferences(necessaryOnly);
    saveCookiePreferences(necessaryOnly);
  };

  const saveCookiePreferences = (prefs: CookiePreferences) => {
    // Set cookie consent preferences
    Cookies.set('cookie-consent', JSON.stringify(prefs), { 
      expires: 365, // 1 year
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production'
    });

    // Set individual consent cookies for different categories
    if (prefs.analytics) {
      Cookies.set('analytics-consent', 'true', { 
        expires: 365,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
      });
    }

    if (prefs.functional) {
      Cookies.set('functional-consent', 'true', { 
        expires: 365,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
      });
    }

    setShowPreferences(false);
  };

  const handlePreferenceChange = (category: keyof CookiePreferences) => {
    if (category === 'necessary') return; // Cannot disable necessary cookies
    
    setPreferences(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSavePreferences = () => {
    saveCookiePreferences(preferences);
  };

  return (
    <>
      <CookieConsent
        location="bottom"
        buttonText="Accept All"
        declineButtonText="Necessary Only"
        cookieName="cookie-consent"
        style={{
          background: '#1a1a1a',
          color: '#ffffff',
          borderTop: '1px solid #333',
          zIndex: 9999,
        }}
        buttonStyle={{
          background: '#ffffff',
          color: '#000000',
          fontSize: '14px',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '4px',
          marginRight: '10px',
        }}
        declineButtonStyle={{
          background: 'transparent',
          color: '#ffffff',
          fontSize: '14px',
          padding: '10px 20px',
          border: '1px solid #ffffff',
          borderRadius: '4px',
          marginRight: '10px',
        }}
        onAccept={handleAcceptAll}
        onDecline={handleAcceptNecessary}
        expires={365}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex-1 mb-4 md:mb-0 md:mr-8">
              <h3 className="text-lg font-semibold mb-2">Cookie Policy</h3>
              <p className="text-sm text-gray-300 mb-2">
                We use cookies to enhance your browsing experience, serve personalized content, 
                and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
              </p>
              <button
                onClick={() => setShowPreferences(!showPreferences)}
                className="text-blue-400 hover:text-blue-300 text-sm underline"
              >
                {showPreferences ? 'Hide' : 'Customize'} Cookie Preferences
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleAcceptAll}
                className="bg-white text-black px-4 py-2 rounded text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Accept All
              </button>
              <button
                onClick={handleAcceptNecessary}
                className="border border-white text-white px-4 py-2 rounded text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                Necessary Only
              </button>
            </div>
          </div>

          {showPreferences && (
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <h4 className="text-md font-semibold mb-4">Cookie Preferences</h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium">Necessary Cookies</h5>
                    <p className="text-sm text-gray-400">
                      Essential for the website to function properly. Cannot be disabled.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.necessary}
                    disabled
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium">Analytics Cookies</h5>
                    <p className="text-sm text-gray-400">
                      Help us understand how visitors interact with our website.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={() => handlePreferenceChange('analytics')}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium">Functional Cookies</h5>
                    <p className="text-sm text-gray-400">
                      Enable enhanced functionality and personalization.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.functional}
                    onChange={() => handlePreferenceChange('functional')}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleSavePreferences}
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </CookieConsent>
    </>
  );
} 