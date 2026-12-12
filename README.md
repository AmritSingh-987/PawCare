
# PawCare – Cat Shelter Volunteer Scheduling

**Savonia University of Applied Sciences | 2026**

**Developed by:** Amrit Singh

## Project Overview

PawCare is a mobile application prototype designed to simplify volunteer scheduling and daily task management in a cat shelter.

The application addresses challenges such as unfilled shifts, duplicate bookings, communication difficulties, medication authorization and veterinary transportation arrangements.

## Main Features

- Weekly volunteer shift planner.
- Shift availability and capacity information.
- Shift booking and cancellation.
- Personal volunteer schedule.
- Five volunteer personas.
- Medication authorization restrictions.
- Veterinary trip information.
- Prevention of duplicate and overlapping bookings.
- Coordinator overview of shift availability.
- Clear and consistent mobile user interface.

## Application Screens

| Screen | Purpose |
|---|---|
| Weekly Planner | View available shifts and filter activities. |
| Shift Overview | View shift details, requirements and booking options. |
| Your Commitments | Manage personal reservations and cancellations. |

## Technologies Used

- React Native
- Expo
- TypeScript
- JavaScript
- Node.js
- Git and GitHub
- Visual Studio Code

## Volunteer Personas

- Shelter Coordinator
- Student Volunteer
- Retired Volunteer
- Veterinary Transport Driver
- New Volunteer

## Running the Application

### Step 1: Open the project folder

Open the PawCare project in Visual Studio Code.

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start the application

```bash
npx expo start
```

To run the application in a web browser:

```bash
npx expo start --web
```

## Testing

The application was evaluated through manual interaction testing and automated model tests.

### TypeScript validation

```bash
npx tsc --noEmit
```

### Compile the test model

```bash
npx tsc src/model.ts --ignoreConfig --outDir .test-build --module commonjs --target es2020 --skipLibCheck
```

### Run automated tests

```bash
node --test tests/model.test.cjs
```

### Test Results

All 12 automated model tests passed during development.

The tests covered:

- Initial shift availability.
- Successful shift reservations.
- Duplicate booking prevention.
- Full shift restrictions.
- Overlapping shift prevention.
- Medication authorization.
- Reservation cancellation.
- Capacity restoration.
- Persona-specific restrictions.

## Design and Development Process

The project followed a structured product design and development process, including:

- Ideation
- Personas and scenarios
- Kano analysis
- Function analysis
- EARS requirements
- Concept generation and selection
- Application implementation
- Evaluation and testing
- Reflection

## Project Structure

```text
PawCare/
├── App.tsx
├── src/
│   ├── model.ts
│   └── styles.ts
├── tests/
│   └── model.test.cjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Current Limitations

PawCare is an educational prototype using fictional, hardcoded data. Reservations are maintained during the current application session.

The application does not include a backend database, real user authentication, persistent storage or live notifications.

Further testing on physical mobile devices and with accessibility settings would be beneficial.

## Future Improvements

- Backend and database integration.
- Secure volunteer authentication.
- Real-time shift synchronization.
- Shift reminders and notifications.
- Improved accessibility.
- Expanded coordinator functionality.

## Author

**Amrit Singh**

Savonia University of Applied Sciences

GitHub: https://github.com/AmritSingh-987

## License

MIT License.
