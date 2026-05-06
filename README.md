# ProductLimitApp

A React Native mobile application that allows users to manage a collection of products with images and prices, with a built-in limit of 5 products.

## Features

- ✅ Add products with name, price, and image
- 📸 Pick images from device gallery using `expo-image-picker`
- 💰 Format prices in Nigerian Naira (₦)
- 🚫 Automatic limit enforcement (maximum 5 products)
- 📱 Cross-platform support (iOS, Android, and Web)
- 🎯 Simple and intuitive user interface

## Tech Stack

- **React Native 0.81.5** - Mobile app framework
- **Expo ~54.0.33** - Development platform
- **React 19.1.0** - UI library
- **React Context API** - State management
- **expo-image-picker** - Image selection functionality
- **react-native-safe-area-context** - Safe area handling

## Installation

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI installed globally

### Steps

1. Clone or download the project
   ```bash
   cd ProductLimitApp
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm start
   ```

## Usage

### Development

Run the app on different platforms:

- **Web**: `npm run web`
- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **General**: `npm start` (displays QR code for scanner)

### How to Use the App

1. Launch the app
2. Enter a product name
3. Enter the price in Nigerian Naira (₦)
4. Select an image from your device gallery
5. Click save to add the product
6. The app will notify you when you've reached the 5-product limit

## Project Structure

```
ProductLimitApp/
├── App.js                          # Main app component
├── index.js                        # Entry point
├── app.json                        # Expo configuration
├── package.json                    # Project dependencies
├── README.md                       # This file
├── assets/                         # Static assets
└── src/
    ├── components/                 # React components
    └── context/
        └── ProductContext.js       # Global state management
```

## Key Components

### ProductContext.js
Manages the application state using React Context:
- `products` - Array of added products
- `addProduct()` - Function to add new products with validation
- Enforces maximum limit of 5 products

### App.js
Main application component that includes:
- Product input form
- Image picker integration
- Product list display
- Form submission handling

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

## License

Private project

## Support

For issues or questions, please contact the project maintainer.
