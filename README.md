# React Native Authentication App

A modern authentication app built with React Native, featuring login, signup, and user profile management. The app uses React Context API for state management and AsyncStorage for persistent authentication.

## Features

### Authentication
- User registration with name, email, and password
- User login with email and password
- Persistent authentication using AsyncStorage
- Secure password handling with visibility toggle
- Form validation and error handling

### Screens
1. **Login Screen**
   - Email and password inputs
   - Password visibility toggle
   - Error message display
   - Navigation to Signup screen
   - Form validation

2. **Signup Screen**
   - Name, email, and password inputs
   - Password visibility toggle
   - Password length validation (minimum 6 characters)
   - Error message display
   - Navigation to Login screen
   - Form validation

3. **Home Screen**
   - Display user profile information
   - User avatar with initials
   - Logout functionality
   - Clean and modern UI

### Technical Features
- TypeScript support for better type safety
- React Context API for state management
- React Navigation for screen management
- AsyncStorage for persistent authentication
- Modern UI components with consistent styling
- Form validation and error handling
- Loading states and spinners
- Responsive design for different screen sizes

## Prerequisites

- Node.js (v14 or later)
- npm or yarn
- React Native development environment setup
- iOS Simulator (for Mac) or Android Emulator

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd AuthApp
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Install iOS dependencies (iOS only):
```bash
cd ios
pod install
cd ..
```

## Running the App

### iOS
```bash
npm run ios
# or
yarn ios
```

### Android
```bash
npm run android
# or
yarn android
```

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Button.tsx
│   ├── InputField.tsx
│   ├── Link.tsx
│   ├── LoadingSpinner.tsx
│   └── Logo.tsx
├── context/           # Context API setup
│   └── AuthContext.tsx
├── navigation/        # Navigation configuration
│   ├── AppNavigator.tsx
│   └── types.ts
├── screens/          # App screens
│   ├── HomeScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SignupScreen.tsx
│   └── styles/       # Screen-specific styles
├── types/            # TypeScript type definitions
│   └── index.ts
└── utils/            # Utility functions and constants
    ├── colors.ts
    └── strings.ts
```

## Dependencies

- `@react-native-async-storage/async-storage`: For persistent storage
- `@react-navigation/native`: For navigation
- `@react-navigation/native-stack`: For stack navigation
- `react-native-vector-icons`: For icons
- `typescript`: For type safety


## License

This project is licensed under the MIT License - see the LICENSE file for details.
