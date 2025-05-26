# Sales2App Integration Setup

This document describes the Sales2App integration added to the Risk Free Technologies platform.

## Overview

The Sales2App integration provides:
- Secure API authentication with 3-hour session limits
- Access to Sales2App activities and customers data
- Automatic session management and renewal
- Integration with the existing Risk Free authentication system

## Environment Variables

Add the following environment variable to your Vercel deployment:

```
NEXT_PUBLIC_SALES2APP_API_KEY=your-sales2app-api-key-here
```

## Features Implemented

### 1. Main Risk Free Hub (`/riskfree`)
- New main page with widget-based app launcher
- Squared widgets for Energy Companion and Sales Loader
- Consistent design with the existing platform

### 2. Sales Loader App (`/riskfree/loader`)
- Sales2App authentication integration
- Session management with 3-hour timeout
- Activities and customers data display
- Real-time session time remaining indicator

### 3. API Integration
- **Login**: Uses fixed credentials (username: cpiva, password: cpiva)
- **Session Management**: 3-hour automatic expiration
- **Data Access**: Activities and customers endpoints
- **Error Handling**: Comprehensive error management

## API Endpoints Used

From the Sales2App API v1.0:
- `POST /account/login` - Authentication
- `GET /account/logout` - Session termination
- `GET /account/detail` - User information
- `GET /activities/list` - Activities data
- `GET /customers/list` - Customers data

## Security Features

1. **Session Timeout**: Automatic logout after 3 hours
2. **Token Storage**: Secure localStorage with expiration
3. **Authentication Check**: Validates session on every API call
4. **Error Handling**: Graceful handling of expired sessions

## Usage

1. Navigate to `/riskfree` (requires Risk Free agency access)
2. Click on the "Sales Loader" widget
3. Click "Connect to Sales2App" to authenticate
4. View activities and customers data
5. Session automatically expires after 3 hours

## File Structure

```
src/
├── app/
│   ├── riskfree/
│   │   ├── page.tsx              # Main hub with widgets
│   │   └── loader/
│   │       └── page.tsx          # Sales Loader app
├── lib/
│   └── sales2app.ts              # API integration utilities
├── contexts/
│   └── Sales2AppContext.tsx      # React context for state management
└── components/
    └── MainWrapper.tsx           # Updated for new routes
```

## Integration Points

- **Authentication**: Integrated with existing NextAuth system
- **Authorization**: Respects Risk Free agency access controls
- **UI**: Consistent with HeroUI design system
- **Navigation**: Seamless integration with existing navigation

## Next Steps

The foundation is now in place for:
1. Additional Sales2App API endpoints
2. More sophisticated data visualization
3. Real-time data updates
4. Advanced filtering and search capabilities 