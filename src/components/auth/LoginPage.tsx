// import React, { useState } from 'react';
// import { Hotel, Lock, User, AlertCircle } from 'lucide-react';
// import { useAuth } from '../../context/AuthContext';

// const LoginPage: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     const success = await login(email, password);
//     if (!success) {
//       setError('Invalid email or password');
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <div className="bg-white rounded-3xl shadow-2xl p-8 border border-orange-100">
//           {/* Logo & Header */}
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl mb-6 shadow-lg">
//               <Hotel className="w-10 h-10 text-white" />
//             </div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">HotelPro</h1>
//             <p className="text-gray-600">Restaurant Management System</p>
//           </div>

//           {/* Login Form */}
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
//                   placeholder="Enter your email"
//                   required
//                 />
//               </div>
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Password
//               </label>
//               <div className="relative">
//                 <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
//                 <input
//                   id="password"
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
//                   placeholder="Enter your password"
//                   required
//                 />
//               </div>
//             </div>

//             {error && (
//               <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-xl border border-red-200">
//                 <AlertCircle className="w-5 h-5" />
//                 <span className="text-sm font-medium">{error}</span>
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-orange-600 hover:to-amber-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
//             >
//               {loading ? 'Signing in...' : 'Sign In'}
//             </button>
//           </form>

//           {/* Demo Credentials */}
//           <div className="mt-8 space-y-4">
//             <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
//               <h3 className="font-semibold text-orange-900 mb-3">Demo Credentials:</h3>
//               <div className="space-y-2 text-sm">
//                 <div className="flex justify-between">
//                   <span className="text-orange-700 font-medium">Admin:</span>
//                   <span className="text-orange-600">admin@hotel.com</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-orange-700 font-medium">Waiter:</span>
//                   <span className="text-orange-600">waiter@hotel.com</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-orange-700 font-medium">Customer:</span>
//                   <span className="text-orange-600">customer@hotel.com</span>
//                 </div>
//                 <div className="mt-3 pt-3 border-t border-orange-300">
//                   <span className="text-orange-700 font-medium">Password for all: </span>
//                   <span className="text-orange-600 font-mono">password123</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import React, { useState } from 'react';
import { Hotel, Lock, User, AlertCircle, ChevronRight, ArrowLeft, UserCheck, Crown, Coffee } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface UserType {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

const LoginPage: React.FC = () => {
  const [step, setStep] = useState<number>(1); // 1: User Type Selection, 2: Login Form
  const [userType, setUserType] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { login } = useAuth();

  const userTypes: UserType[] = [
    {
      id: 'admin',
      title: 'Admin',
      description: 'Full system access and management',
      icon: Crown,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700'
    },
    {
      id: 'waiter',
      title: 'Waiter',
      description: 'Order management and service',
      icon: UserCheck,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700'
    },
    {
      id: 'customer',
      title: 'Customer',
      description: 'Browse menu and place orders',
      icon: Coffee,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700'
    }
  ];

  const handleUserTypeSelect = (type: string): void => {
    setUserType(type);
    setStep(2);
    setError('');
    // Auto-fill email based on user type for demo
    setEmail(`${type}@hotel.com`);
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(email, password, userType);
      if (!success) {
        setError('Invalid email or password');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const goBack = (): void => {
    setStep(1);
    setUserType('');
    setEmail('');
    setPassword('');
    setError('');
  };

  const selectedUserType = userTypes.find(type => type.id === userType);

  // Step 1: User Type Selection
  const renderUserTypeSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Select User Type</h2>
        <p className="text-gray-600 text-sm">Choose your role to continue</p>
      </div>

      <div className="space-y-4">
        {userTypes.map((type) => {
          const IconComponent = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => handleUserTypeSelect(type.id)}
              className={`w-full p-4 ${type.bgColor} ${type.borderColor} border-2 rounded-xl hover:shadow-md transition-all duration-200 text-left group hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-500`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 bg-gradient-to-r ${type.color} rounded-lg shadow-sm`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${type.textColor} text-lg`}>{type.title}</h3>
                    <p className="text-gray-600 text-sm">{type.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  // Step 2: Login Form
  const renderLoginForm = () => (
    <div className="space-y-6">
      {/* Back Button & User Type Display */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </button>
        {selectedUserType && (
          <div className="flex items-center space-x-2">
            <div className={`p-2 bg-gradient-to-r ${selectedUserType.color} rounded-lg`}>
              <selectedUserType.icon className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">{selectedUserType.title}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
            Email Address
          </label>
          <div className="relative">
            <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
              placeholder={`Enter your ${userType} email`}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-3">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
              placeholder="Enter your password"
              required
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-xl border border-red-200">
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-orange-600 hover:to-amber-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {loading ? 'Signing in...' : `Sign In as ${selectedUserType?.title}`}
        </button>
      </form>

      {/* Demo Credentials for Selected User Type */}
      <div className="mt-8">
        <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
          <h3 className="font-semibold text-orange-900 mb-3">Demo Credentials for {selectedUserType?.title}:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-orange-700 font-medium">Email:</span>
              <span className="text-orange-600">{userType}@hotel.com</span>
            </div>
            <div className="flex justify-between">
              <span className="text-orange-700 font-medium">Password:</span>
              <span className="text-orange-600 font-mono">password123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-orange-100">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl mb-6 shadow-lg">
              <Hotel className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">HotelPro</h1>
            <p className="text-gray-600">Restaurant Management System</p>
          </div>

          {/* Conditional Rendering Based on Step */}
          {step === 1 ? renderUserTypeSelection() : renderLoginForm()}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;