import { useState, useEffect } from "react";
import { Globe, Eye, EyeOff, Loader2, Wifi } from "lucide-react";

interface CaptivePortalProps {
  portalSettings?: any;
  onLogin?: (credentials: any) => void;
}

const defaultSettings = {
  title: "SKYNITY WiFi Portal",
  welcomeMessage: "Welcome to SKYNITY Hotspot Service",
  footerText: "© 2026 SKYNITY. All rights reserved.",
  backgroundColor: "#10b981",
  textColor: "#ffffff",
  buttonColor: "#059669",
  logoUrl: "",
  useGradient: false,
  gradientBackground: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  rememberMe: true,
  showTerms: true,
  redirectUrl: "https://skynity.com",
  loadingAnimation: true,
};

export function CaptivePortal({ portalSettings = defaultSettings, onLogin }: CaptivePortalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
    rememberMe: false,
    agreeTerms: false,
  });

  useEffect(() => {
    // Load saved portal settings
    const savedSettings = localStorage.getItem('portalSettings');
    if (savedSettings) {
      // Use saved settings if provided
      Object.assign(defaultSettings, JSON.parse(savedSettings));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginForm.username || !loginForm.password) {
      alert("Please enter both username and password");
      return;
    }

    if (portalSettings.showTerms && !loginForm.agreeTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Call parent login handler if provided
      if (onLogin) {
        await onLogin(loginForm);
      } else {
        // Default behavior: redirect to success page
        window.location.href = portalSettings.redirectUrl || "https://skynity.com";
      }
    } catch (error) {
      alert("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const backgroundStyle = portalSettings.useGradient 
    ? { background: portalSettings.gradientBackground }
    : { backgroundColor: portalSettings.backgroundColor };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={backgroundStyle}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* WiFi Signal Animation */}
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2">
          <Wifi className="w-16 h-16 text-white opacity-50 animate-pulse" />
        </div>

        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white border-opacity-20 p-8">
          {/* Logo Section */}
          <div className="text-center mb-8">
            {portalSettings.logoUrl ? (
              <img 
                src={portalSettings.logoUrl} 
                alt="Portal Logo" 
                className="w-20 h-20 mx-auto rounded-full object-cover border-4 border-white border-opacity-30 shadow-lg"
              />
            ) : (
              <div className="w-20 h-20 mx-auto bg-white bg-opacity-20 rounded-full flex items-center justify-center border-4 border-white border-opacity-30 shadow-lg">
                <Globe className="w-10 h-10" style={{ color: portalSettings.textColor }} />
              </div>
            )}
          </div>

          {/* Title and Welcome */}
          <div className="text-center mb-8">
            <h1 
              className="text-2xl font-bold mb-2"
              style={{ color: portalSettings.textColor }}
            >
              {portalSettings.title}
            </h1>
            <p 
              className="text-sm opacity-90"
              style={{ color: portalSettings.textColor }}
            >
              {portalSettings.welcomeMessage}
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                required
                className="w-full px-4 py-3 pl-12 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 backdrop-blur-sm transition-all"
                style={{ color: portalSettings.textColor }}
              />
              <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-70" style={{ color: portalSettings.textColor }} />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                required
                className="w-full px-4 py-3 pl-12 pr-12 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 backdrop-blur-sm transition-all"
                style={{ color: portalSettings.textColor }}
              />
              <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 opacity-70" style={{ color: portalSettings.textColor }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
                style={{ color: portalSettings.textColor }}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Remember Me Checkbox */}
            {portalSettings.rememberMe && (
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={loginForm.rememberMe}
                  onChange={(e) => setLoginForm({...loginForm, rememberMe: e.target.checked})}
                  className="w-4 h-4 rounded border-white border-opacity-50 bg-white bg-opacity-20 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                />
                <span className="text-sm opacity-90" style={{ color: portalSettings.textColor }}>
                  Remember me
                </span>
              </label>
            )}

            {/* Terms and Conditions */}
            {portalSettings.showTerms && (
              <div>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={loginForm.agreeTerms}
                    onChange={(e) => setLoginForm({...loginForm, agreeTerms: e.target.checked})}
                    required
                    className="w-4 h-4 rounded border-white border-opacity-50 bg-white bg-opacity-20 focus:ring-2 focus:ring-white focus:ring-opacity-50 mt-1"
                  />
                  <span className="text-sm opacity-90" style={{ color: portalSettings.textColor }}>
                    I agree to the{" "}
                    <button
                      type="button"
                      className="underline hover:no-underline font-medium"
                      style={{ color: portalSettings.textColor }}
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Terms and Conditions: This is a demo portal. By using this service, you agree to our terms of service and privacy policy.");
                      }}
                    >
                      Terms & Conditions
                    </button>
                    {" "}and{" "}
                    <button
                      type="button"
                      className="underline hover:no-underline font-medium"
                      style={{ color: portalSettings.textColor }}
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Privacy Policy: We value your privacy and do not collect personal information beyond what is necessary for authentication.");
                      }}
                    >
                      Privacy Policy
                    </button>
                  </span>
                </label>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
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
                <span className="flex items-center justify-center gap-2">
                  <Wifi className="w-4 h-4" />
                  Connect to WiFi
                </span>
              )}
              
              {/* Button Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700" />
              
              {/* Loading Animation Overlay */}
              {portalSettings.loadingAnimation && isLoading && (
                <div className="absolute inset-0 bg-white bg-opacity-20 animate-pulse" />
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-white border-opacity-20">
            <p 
              className="text-xs text-center opacity-75"
              style={{ color: portalSettings.textColor }}
            >
              {portalSettings.footerText}
            </p>
          </div>

          {/* Connection Status */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white bg-opacity-20 border border-white border-opacity-30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs" style={{ color: portalSettings.textColor }}>
                Connected to SKYNITY Hotspot
              </span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-xs opacity-70" style={{ color: portalSettings.textColor }}>
            For support, contact: support@skynity.com
          </p>
        </div>
      </div>
    </div>
  );
}
