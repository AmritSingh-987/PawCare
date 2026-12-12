# PawCare
Three-screen Expo prototype for the Savonia cat shelter case. All records are fictional and session-only. No backend.

## Run
Create a fresh Expo blank TypeScript project (`npx create-expo-app@latest PawCare --template blank-typescript`). Copy App.tsx, src/ and tests/ from this archive into that project. Run `npx expo install react-native-safe-area-context` and `npx expo start`.

## Model tests
Run `npx tsc src/model.ts --target es2020 --module commonjs --outDir .test-build` then `node --test tests/model.test.cjs`.

The original model was not supplied; this implementation reconstructs the sample week from the report and test assertions. Clinic/carrier details are explicitly fictional. The UI needs device testing, including large text. Update your own report and screenshots to reflect the actual implementation and your own work.
