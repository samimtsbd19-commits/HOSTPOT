import { useState, useEffect } from "react";
import { Globe, Eye, Save, Upload, Check, X, Loader2, Smartphone, Tablet, Monitor } from "lucide-react";
import { useApp } from "../context/AppContext";

const presetThemes = [
  { name: "Ocean Blue", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", button: "#4c51bf" },
  { name: "Sunset Orange", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)", button: "#f56565" },
  { name: "Forest Green", gradient: "linear-gradient(135deg, #00b09b 0%, #96c93d 100%)", button: "#38a169" },
  { name: "Royal Purple", gradient: "linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)", button: "#6b46c1" },
  { name: "Midnight Dark", gradient: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)", button: "#2d3748" },
  { name: "Coral Pink", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)", button: "#ed64a6" },
  { name: "Sky Blue", gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)", button: "#4299e1" },
  { name: "Emerald Green", gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)", button: "#059669" },
];

export function PortalPage() {
  const { showNotification, clearDemoData, exportDatabase, importDatabase } = useApp();
  const [portalSettings, setPortalSettings] = useState({
    title: "SKYNITY WiFi Portal",
    welcomeMessage: "Welcome to SKYNITY Hotspot Service",
    footerText: "© 2026 SKYNITY. All rights reserved.",
    backgroundColor: "#10b981",
    textColor: "#ffffff",
    buttonColor: "#059669",
    logoUrl: "",
    termsUrl: "",
    privacyUrl: "",
    useGradient: false,
    gradientBackground: presetThemes[7].gradient,
    rememberMe: true,
    showTerms: true,
    redirectUrl: "https://skynity.com",
    loadingAnimation: true,
  });

  const [previewMode, setPreviewMode] = useState(false);
  const [devicePreview, setDevicePreview] = useState("desktop");
  const [isLoading, setIsLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });

  useEffect(() => {
    // Load settings from localStorage/database
    const savedSettings = localStorage.getItem('portalSettings');
    if (savedSettings) {
      setPortalSettings(JSON.parse(savedSettings));
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem('portalSettings', JSON.stringify(portalSettings));
    showNotification('Portal settings saved successfully!', 'success');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      showNotification('Login successful! Redirecting...', 'success');
      
      // Redirect after login
      setTimeout(() => {
        window.open(portalSettings.redirectUrl, '_blank');
      }, 1500);
    }, 2000);
  };

  const applyTheme = (theme: any) => {
    setPortalSettings({
      ...portalSettings,
      useGradient: true,
      gradientBackground: theme.gradient,
      buttonColor: theme.button,
    });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Settings Panel */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="bg-emerald-500 text-white px-6 py-4 rounded-t-lg">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Portal Page Settings
              </h2>
            </div>

            <div className="p-6 space-y-4">
              {/* Basic Settings */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Portal Title
                </label>
                <input
                  type="text"
                  value={portalSettings.title}
                  onChange={(e) =>
                    setPortalSettings({
                      ...portalSettings,
                      title: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Welcome Message
                </label>
                <textarea
                  value={portalSettings.welcomeMessage}
                  onChange={(e) =>
                    setPortalSettings({
                      ...portalSettings,
                      welcomeMessage: e.target.value,
                    })
                  }
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Footer Text
                </label>
                <input
                  type="text"
                  value={portalSettings.footerText}
                  onChange={(e) =>
                    setPortalSettings({
                      ...portalSettings,
                      footerText: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Redirect URL (after login)
                </label>
                <input
                  type="url"
                  value={portalSettings.redirectUrl}
                  onChange={(e) =>
                    setPortalSettings({
                      ...portalSettings,
                      redirectUrl: e.target.value,
                    })
                  }
                  placeholder="https://example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Theme Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preset Themes
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {presetThemes.map((theme, index) => (
                    <button
                      key={index}
                      onClick={() => applyTheme(theme)}
                      className="p-3 rounded-lg border-2 border-gray-200 hover:border-emerald-500 transition-colors"
                      style={{ background: theme.gradient }}
                    >
                      <span className="text-white text-xs font-medium drop-shadow">
                        {theme.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Settings */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Background Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={portalSettings.backgroundColor}
                      onChange={(e) =>
                        setPortalSettings({
                          ...portalSettings,
                          backgroundColor: e.target.value,
                          useGradient: false,
                        })
                      }
                      className="w-12 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={portalSettings.backgroundColor}
                      onChange={(e) =>
                        setPortalSettings({
                          ...portalSettings,
                          backgroundColor: e.target.value,
                          useGradient: false,
                        })
                      }
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Text Color
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={portalSettings.textColor}
                      onChange={(e) =>
                        setPortalSettings({
                          ...portalSettings,
                          textColor: e.target.value,
                        })
                      }
                      className="w-12 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={portalSettings.textColor}
                      onChange={(e) =>
                        setPortalSettings({
                          ...portalSettings,
                          textColor: e.target.value,
                        })
                      }
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Feature Toggles */}
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={portalSettings.useGradient}
                    onChange={(e) =>
                      setPortalSettings({
                        ...portalSettings,
                        useGradient: e.target.checked,
                      })
                    }
                    className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Use Gradient Background
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={portalSettings.rememberMe}
                    onChange={(e) =>
                      setPortalSettings({
                        ...portalSettings,
                        rememberMe: e.target.checked,
                      })
                    }
                    className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Show "Remember Me" Checkbox
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={portalSettings.showTerms}
                    onChange={(e) =>
                      setPortalSettings({
                        ...portalSettings,
                        showTerms: e.target.checked,
                      })
                    }
                    className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Show Terms & Conditions
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={portalSettings.loadingAnimation}
                    onChange={(e) =>
                      setPortalSettings({
                        ...portalSettings,
                        loadingAnimation: e.target.checked,
                      })
                    }
                    className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Enable Loading Animation
                  </span>
                </label>
              </div>

              {/* Logo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Logo Upload
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="logo-upload"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setPortalSettings({
                            ...portalSettings,
                            logoUrl: event.target?.result as string,
                          });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <label
                    htmlFor="logo-upload"
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Logo
                  </label>
                  {portalSettings.logoUrl && (
                    <span className="text-sm text-green-600 flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      Logo uploaded
                    </span>
                  )}
                </div>
              </div>

              {/* Database Management */}
              <div className="border-t pt-4">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Database Management</h3>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to clear all demo data? This action cannot be undone.')) {
                        clearDemoData();
                      }
                    }}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Clear Demo Data
                  </button>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={exportDatabase}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Export DB
                    </button>
                    
                    <label className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors cursor-pointer flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      Import DB
                      <input
                        type="file"
                        accept=".json"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            importDatabase(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setPreviewMode(!previewMode)}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  {previewMode ? "Hide Preview" : "Show Preview"}
                </button>
                <button 
                  onClick={saveSettings}
                  className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Settings
                </button>
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-6">
            <div className="bg-gray-800 text-white px-6 py-4 rounded-t-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Portal Preview
                </h2>
                
                {/* Device Preview Buttons */}
                <div className="flex gap-1 bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setDevicePreview("mobile")}
                    className={`p-2 rounded transition-colors ${
                      devicePreview === "mobile" 
                        ? "bg-emerald-500 text-white" 
                        : "text-gray-300 hover:text-white hover:bg-gray-600"
                    }`}
                    title="Mobile View"
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDevicePreview("tablet")}
                    className={`p-2 rounded transition-colors ${
                      devicePreview === "tablet" 
                        ? "bg-emerald-500 text-white" 
                        : "text-gray-300 hover:text-white hover:bg-gray-600"
                    }`}
                    title="Tablet View"
                  >
                    <Tablet className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDevicePreview("desktop")}
                    className={`p-2 rounded transition-colors ${
                      devicePreview === "desktop" 
                        ? "bg-emerald-500 text-white" 
                        : "text-gray-300 hover:text-white hover:bg-gray-600"
                    }`}
                    title="Desktop View"
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6">
              {/* Preview Content */}
              <div className="flex justify-center">
                <div
                  className={`rounded-lg overflow-hidden transition-all duration-300 ${
                    devicePreview === "mobile" 
                      ? "w-full max-w-sm"
                      : devicePreview === "tablet"
                      ? "w-full max-w-2xl"
                      : "w-full max-w-4xl"
                  }`}
                  style={{
                    background: portalSettings.useGradient 
                      ? portalSettings.gradientBackground 
                      : portalSettings.backgroundColor,
                    minHeight: "600px",
                  }}
                >
                  {/* Captive Portal Form */}
                  <form onSubmit={handleLogin} className="p-8 h-full flex flex-col justify-center">
                    <div className="text-center space-y-6 max-w-md mx-auto">
                      {/* Logo */}
                      {portalSettings.logoUrl ? (
                        <img 
                          src={portalSettings.logoUrl} 
                          alt="Portal Logo" 
                          className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-white border-opacity-20"
                        />
                      ) : (
                        <div className="w-24 h-24 mx-auto bg-white bg-opacity-20 rounded-full flex items-center justify-center border-4 border-white border-opacity-20">
                          <Globe className="w-12 h-12" style={{ color: portalSettings.textColor }} />
                        </div>
                      )}

                      {/* Title */}
                      <h1 
                        className="text-3xl md:text-4xl font-bold mb-2"
                        style={{ color: portalSettings.textColor }}
                      >
                        {portalSettings.title}
                      </h1>

                      {/* Welcome Message */}
                      <p 
                        className="text-lg md:text-xl opacity-90 mb-8"
                        style={{ color: portalSettings.textColor }}
                      >
                        {portalSettings.welcomeMessage}
                      </p>

                      {/* Login Form */}
                      <div className="space-y-4 w-full">
                        <input
                          type="text"
                          placeholder="Username"
                          value={loginForm.username}
                          onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 backdrop-blur-sm"
                          style={{ color: portalSettings.textColor }}
                        />
                        <input
                          type="password"
                          placeholder="Password"
                          value={loginForm.password}
                          onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                          required
                          className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 backdrop-blur-sm"
                          style={{ color: portalSettings.textColor }}
                        />
                        
                        {/* Remember Me Checkbox */}
                        {portalSettings.rememberMe && (
                          <label className="flex items-center gap-3 text-white">
                            <input
                              type="checkbox"
                              checked={loginForm.rememberMe}
                              onChange={(e) => setLoginForm({...loginForm, rememberMe: e.target.checked})}
                              className="w-4 h-4 rounded border-white border-opacity-50 bg-white bg-opacity-20 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                            />
                            <span className="text-sm opacity-90">Remember me</span>
                          </label>
                        )}

                        {/* Terms and Conditions */}
                        {portalSettings.showTerms && (
                          <div className="text-center">
                            <label className="flex items-center gap-3 text-white text-sm">
                              <input
                                type="checkbox"
                                required
                                className="w-4 h-4 rounded border-white border-opacity-50 bg-white bg-opacity-20 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                              />
                              <span className="opacity-90">
                                I agree to the 
                                <button
                                  type="button"
                                  className="underline hover:no-underline ml-1"
                                  style={{ color: portalSettings.textColor }}
                                >
                                  Terms & Conditions
                                </button>
                              </span>
                            </label>
                          </div>
                        )}

                        {/* Login Button */}
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full px-4 py-3 rounded-lg font-semibold text-white shadow-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden"
                          style={{
                            backgroundColor: portalSettings.buttonColor,
                          }}
                        >
                          {isLoading ? (
                            <div className="flex items-center justify-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Authenticating...</span>
                            </div>
                          ) : (
                            "Login"
                          )}
                          
                          {/* Loading Animation Overlay */}
                          {portalSettings.loadingAnimation && isLoading && (
                            <div className="absolute inset-0 bg-white bg-opacity-20 animate-pulse" />
                          )}
                        </button>
                      </div>

                      {/* Footer */}
                      <p 
                        className="text-sm opacity-75 pt-6"
                        style={{ color: portalSettings.textColor }}
                      >
                        {portalSettings.footerText}
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
