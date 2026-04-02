# NexLearn - Exam Platform

A modern, feature-rich online examination platform built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

### Authentication Flow
- **Phone-based OTP authentication** - Secure login with phone number verification
- **User profile creation** - Collect name, email, and qualification information
- **Token-based sessions** - JWT token management with localStorage persistence

### Exam Features
- **Multiple tests** - Browse and select from available exams
- **Full-featured test interface** with:
  - Real-time countdown timer with visual warnings
  - Question viewer with image support
  - Radio button answer selection
  - Mark for review functionality
  - Question navigation grid showing status

### Results & Analytics
- **Instant results display** after test submission
- **Detailed breakdown** of:
  - Total score and percentage
  - Correct/incorrect/unattempted counts
  - Pass/fail status indication
- **Visual feedback** with color-coded indicators

## Tech Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: Zustand with localStorage persistence
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Native Fetch API

## Project Structure

```
app/
├── page.tsx                          # Root redirect page
├── layout.tsx                        # Root layout with metadata
├── globals.css                       # Global styles
├── login/
│   ├── page.tsx                      # Phone number entry
│   ├── otp/
│   │   └── page.tsx                  # OTP verification
│   └── profile/
│       └── page.tsx                  # Profile creation
├── tests/
│   ├── page.tsx                      # Tests listing
│   └── [testId]/
│       ├── instructions/
│       │   └── page.tsx              # Test instructions
│       ├── test/
│       │   └── page.tsx              # Exam interface
│       └── results/
│           └── page.tsx              # Results display

components/
├── Header.tsx                        # Navigation header
├── AuthCard.tsx                      # Auth layout wrapper
├── QuestionViewer.tsx                # Question display & answer selection
├── Timer.tsx                         # Countdown timer
└── QuestionGrid.tsx                  # Question navigation grid

lib/
├── api.ts                            # API service layer
├── storage.ts                        # localStorage helpers
└── stores/
    ├── authStore.ts                  # Auth state (Zustand)
    └── examStore.ts                  # Exam state (Zustand)
```

## Installation

1. **Clone and install dependencies**:
```bash
git clone <repository>
cd nexlearn
pnpm install
```

2. **Configure environment** (if needed):
   - API calls are made to `https://test.nexlearn.tech`
   - Token is stored in localStorage under `auth-storage` key

3. **Run development server**:
```bash
pnpm dev
```

Visit `http://localhost:3000` to start the application.

## API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP and get token
- `POST /api/auth/profile` - Create user profile
- `GET /api/auth/profile` - Get user profile

### Exams
- `GET /api/tests` - List all available tests
- `GET /api/tests/{testId}` - Get test details
- `GET /api/tests/{testId}/questions` - Get test questions
- `POST /api/tests/{testId}/submit` - Submit test answers
- `GET /api/tests/{testId}/results` - Get test results

## State Management

### Auth Store (Zustand)
Manages user authentication state with persistence:
- User profile information
- JWT token
- Phone number and OTP
- Loading and error states

### Exam Store (Zustand)
Manages exam/test state:
- Test details and questions
- Current question index
- User answers and review marks
- Timer countdown
- Test completion status

## Styling

- **Color Scheme**: Dark navy/teal theme matching mockups
- **Responsive Design**: Mobile-first approach
- **Tailwind CSS**: Utility-first styling with custom components
- **Design Tokens**: Consistent spacing, typography, and colors

## Features in Detail

### Timer
- Displays remaining time in HH:MM:SS format
- Visual warnings at 5 minutes and 1 minute remaining
- Automatic test submission when time runs out

### Question Navigation
- Visual grid showing all questions (1-100)
- Color coding:
  - Green: Answered questions
  - Yellow: Marked for review
  - Purple: Answered and marked for review
  - Gray: Unanswered questions
- Current question highlighted with ring

### Mark for Review
- Toggle review status without affecting answer
- Different visual indicators for marked questions
- Separate counter for review-marked questions

## Future Enhancements

- [ ] Answer explanations and reviews
- [ ] Performance analytics dashboard
- [ ] Multiple test attempts with history
- [ ] Leaderboard and rankings
- [ ] Offline mode support
- [ ] Custom question filters
- [ ] Admin panel for test management

## Performance Optimizations

- Server-side rendering where appropriate
- Client-side state hydration for fast interactions
- Image optimization with Next.js Image component
- Code splitting at route boundaries
- CSS-in-JS with Tailwind for minimal bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project

## Support

For issues or questions, please create an issue in the repository.
