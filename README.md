# Days Alive Counter

A modern Angular web application that calculates the number of days between a selected date and today. The app automatically determines whether the selected date is in the future or past and displays the appropriate count.

## 🎯 Features

- **Smart Date Detection**: Automatically determines if the selected date is in the future ("days until") or past ("days from today")
- **Multiple Format Display**: View results in days (default), weeks, months, or years
- **Real-time Updates**: Live calculation as you select dates
- **Modern UI**: Clean, responsive design with Angular Material components
- **Mobile Friendly**: Optimized for all device sizes

## 🚀 Quick Start

### Prerequisites
- Node.js (v22.12.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd days-alive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

## 🛠️ Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run lint` - Run linting

### Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── date-picker/
│   │   ├── results-display/
│   │   └── format-selector/
│   ├── services/
│   │   └── date-calculator.service.ts
│   ├── models/
│   │   └── date-result.model.ts
│   └── app.component.ts
├── assets/
└── styles/
```

## 🎨 UI/UX Design

- **Color Scheme**: Modern, accessible colors with proper contrast
- **Typography**: Clean, readable fonts
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

## 📱 Features Breakdown

### Core Functionality
1. **Date Selection**: Angular Material date picker with custom validation
2. **Auto Direction**: Future dates show "days until", past dates show "days from today"
3. **Format Toggle**: Switch between days, weeks, months, years
4. **Real-time Calculation**: Instant updates as user interacts

### Technical Implementation
- **Angular 19+**: Latest Angular framework
- **TypeScript**: Type-safe development
- **Angular Material**: UI component library
- **Tailwind CSS**: Utility-first CSS framework
- **date-fns**: Modern date manipulation library

## 🔧 Configuration

The app can be configured through environment files:
- `src/environments/environment.ts` - Development settings
- `src/environments/environment.prod.ts` - Production settings

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 Changelog

### v1.0.0 (In Development)
- ✅ Project setup and dependencies installed
- ✅ Angular Material and Tailwind CSS configured
- ✅ Core services and models implemented
- 🔄 Core components (in progress)
- 🔄 UI/UX implementation (planned)
- 🔄 Testing and optimization (planned)
