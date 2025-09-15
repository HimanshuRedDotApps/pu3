import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { X, Eye, EyeOff, ArrowLeft, Check, Calendar } from 'lucide-react';

interface LoginSignupPageProps {
  onNavigate?: (page: string) => void;
  onLogin?: (userType: 'diner' | 'business') => void;
}

export default function LoginSignupPage({ onNavigate, onLogin }: LoginSignupPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [signupStep, setSignupStep] = useState(1);
  
  // Login states
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  // Signup states
  const [signupData, setSignupData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    otp: '',
    firstName: '',
    lastName: '',
    birthday: '',
    referralCode: ''
  });
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpTimer, setOtpTimer] = useState(60);
  const [canResendOtp, setCanResendOtp] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login data:', loginData);
    // After successful login, call onLogin and navigate to dashboard
    onLogin?.('diner'); // Default to 'diner' for now
  };

  const handleSignupStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Simulate sending OTP
    setSignupStep(2);
    startOtpTimer();
  };

  const handleSignupStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    // Verify OTP logic here
    if (signupData.otp.length === 6) {
      setSignupStep(3);
    }
  };

  const handleSignupStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    // Complete signup logic here
    console.log('Signup completed:', signupData);
    // Navigate to home after successful signup
    if (onNavigate) {
      onNavigate('home');
    }
  };

  const startOtpTimer = () => {
    setCanResendOtp(false);
    setOtpTimer(60);
    const timer = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          setCanResendOtp(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resendOtp = () => {
    // Resend OTP logic
    startOtpTimer();
  };

  const resetSignup = () => {
    setSignupStep(1);
    setSignupData({
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      otp: '',
      firstName: '',
      lastName: '',
      birthday: '',
      referralCode: ''
    });
  };

  return (
    <div className="min-h-screen bg-[#fefdf9] pt-20">
      <div className="max-w-md mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#C6A767] to-[#D6AD60] text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">
                  {isLogin ? 'Welcome Back' : 'Join Our Family'}
                </h1>
                <p className="text-white/80 mt-1">
                  {isLogin 
                    ? 'Sign in to your account' 
                    : signupStep === 1 ? 'Create your account'
                    : signupStep === 2 ? 'Verify your phone'
                    : 'Complete your profile'
                  }
                </p>
              </div>
              <button 
                onClick={() => onNavigate?.('home')}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Signup Progress Bar */}
            {!isLogin && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/80">Step {signupStep} of 3</span>
                  <span className="text-sm text-white/80">{Math.round((signupStep / 3) * 100)}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white rounded-full h-2 transition-all duration-500"
                    style={{ width: `${(signupStep / 3) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            {isLogin ? (
              /* LOGIN FORM */
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#033A58] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#033A58] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      {showLoginPassword ? <EyeOff className="w-5 h-5 text-gray-500" /> : <Eye className="w-5 h-5 text-gray-500" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-[#C6A767] border-gray-300 rounded focus:ring-[#C6A767]" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <button type="button" className="text-sm text-[#C6A767] hover:text-[#B8860B] transition-colors">
                    Forgot password?
                  </button>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-3 rounded-lg font-semibold text-lg"
                >
                  Sign In
                </Button>

                <div className="text-center">
                  <span className="text-gray-600">Don't have an account? </span>
                  <button 
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-[#C6A767] hover:text-[#B8860B] font-medium transition-colors"
                  >
                    Sign up
                  </button>
                </div>
              </form>
            ) : (
              /* SIGNUP FORMS */
              <>
                {signupStep === 1 && (
                  <motion.form 
                    onSubmit={handleSignupStep1}
                    className="space-y-6"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={signupData.email}
                        onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Phone Number *
                      </label>
                      <div className="flex">
                        <div className="flex items-center px-3 py-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg">
                          <span className="text-sm font-medium text-gray-700">+65</span>
                        </div>
                        <input
                          type="tel"
                          value={signupData.phone}
                          onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                          placeholder="8123 4567"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Create Password *
                      </label>
                      <div className="relative">
                        <input
                          type={showSignupPassword ? 'text' : 'password'}
                          value={signupData.password}
                          onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                          placeholder="Create a strong password"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPassword(!showSignupPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          {showSignupPassword ? <EyeOff className="w-5 h-5 text-gray-500" /> : <Eye className="w-5 h-5 text-gray-500" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={signupData.confirmPassword}
                          onChange={(e) => setSignupData({...signupData, confirmPassword: e.target.value})}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                          placeholder="Confirm your password"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5 text-gray-500" /> : <Eye className="w-5 h-5 text-gray-500" />}
                        </button>
                      </div>
                      {signupData.password && signupData.confirmPassword && signupData.password !== signupData.confirmPassword && (
                        <p className="text-red-500 text-sm mt-1">Passwords do not match</p>
                      )}
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-[#C6A767] hover:bg-[#B8860B] text-white py-3 rounded-lg font-semibold text-lg"
                      disabled={!signupData.email || !signupData.phone || !signupData.password || !signupData.confirmPassword || signupData.password !== signupData.confirmPassword}
                    >
                      Continue
                    </Button>

                    <div className="text-center">
                      <span className="text-gray-600">Already have an account? </span>
                      <button 
                        type="button"
                        onClick={() => setIsLogin(true)}
                        className="text-[#C6A767] hover:text-[#B8860B] font-medium transition-colors"
                      >
                        Sign in
                      </button>
                    </div>
                  </motion.form>
                )}

                {signupStep === 2 && (
                  <motion.form 
                    onSubmit={handleSignupStep2}
                    className="space-y-6"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 bg-[#C6A767]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="w-8 h-8 bg-[#C6A767] rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-[#033A58] mb-2">
                        Verify Your Phone Number
                      </h3>
                      <p className="text-gray-600 text-sm">
                        We've sent a 6-digit code to<br />
                        <span className="font-medium">+65 {signupData.phone}</span>
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Enter 6-digit OTP
                      </label>
                      <input
                        type="text"
                        value={signupData.otp}
                        onChange={(e) => setSignupData({...signupData, otp: e.target.value.replace(/\D/g, '').slice(0, 6)})}
                        className="w-full px-4 py-3 text-center text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all tracking-widest"
                        placeholder="000000"
                        maxLength={6}
                        required
                      />
                    </div>

                    <div className="text-center">
                      {canResendOtp ? (
                        <button
                          type="button"
                          onClick={resendOtp}
                          className="text-[#C6A767] hover:text-[#B8860B] font-medium transition-colors"
                        >
                          Resend OTP
                        </button>
                      ) : (
                        <p className="text-gray-500 text-sm">
                          Resend OTP in <span className="font-medium">{otpTimer}s</span>
                        </p>
                      )}
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={() => setSignupStep(1)}
                        className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                      </Button>
                      <Button 
                        type="submit"
                        className="flex-1 bg-[#C6A767] hover:bg-[#B8860B] text-white font-semibold"
                        disabled={signupData.otp.length !== 6}
                      >
                        Verify
                      </Button>
                    </div>
                  </motion.form>
                )}

                {signupStep === 3 && (
                  <motion.form 
                    onSubmit={handleSignupStep3}
                    className="space-y-6"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#033A58] mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          value={signupData.firstName}
                          onChange={(e) => setSignupData({...signupData, firstName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                          placeholder="John"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#033A58] mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          value={signupData.lastName}
                          onChange={(e) => setSignupData({...signupData, lastName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Birthday
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={signupData.birthday}
                          onChange={(e) => setSignupData({...signupData, birthday: e.target.value})}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                        />
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#033A58] mb-2">
                        Got a referral code?
                      </label>
                      <input
                        type="text"
                        value={signupData.referralCode}
                        onChange={(e) => setSignupData({...signupData, referralCode: e.target.value.toUpperCase()})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C6A767] focus:border-transparent outline-none transition-all"
                        placeholder="Enter referral code (optional)"
                      />
                      {signupData.referralCode && (
                        <p className="text-green-600 text-sm mt-1 flex items-center">
                          <Check className="w-4 h-4 mr-1" />
                          Get 10% off your first order!
                        </p>
                      )}
                    </div>

                    <div className="bg-[#C6A767]/5 border border-[#C6A767]/20 rounded-lg p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        By creating an account, you agree to our{' '}
                        <button type="button" className="text-[#C6A767] hover:text-[#B8860B] underline">
                          Terms of Service
                        </button>{' '}
                        and{' '}
                        <button type="button" className="text-[#C6A767] hover:text-[#B8860B] underline">
                          Privacy Policy
                        </button>
                      </p>
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        type="button"
                        variant="outline"
                        onClick={() => setSignupStep(2)}
                        className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                      </Button>
                      <Button 
                        type="submit"
                        className="flex-1 bg-[#C6A767] hover:bg-[#B8860B] text-white font-semibold"
                        disabled={!signupData.firstName || !signupData.lastName}
                      >
                        Complete Signup
                      </Button>
                    </div>
                  </motion.form>
                )}
              </>
            )}
          </div>

          {/* Bottom Navigation */}
          {!isLogin && signupStep > 1 && (
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <button 
                  onClick={resetSignup}
                  className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Start over
                </button>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        step <= signupStep ? 'bg-[#C6A767]' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>




      </div>
    </div>
  );
}