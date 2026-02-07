📂 Prompt Vault
The Prompt Engineering OS for Mobile
Prompt Vault is a high-fidelity, mobile-first web application designed for prompt engineers, researchers, and AI enthusiasts. Built with a focus on native iOS aesthetics, it serves as a central hub to learn, debug, simulate, and store AI prompts using a sophisticated "App Shell" architecture.

✨ Key Features
🛠️ The Prompt Lab
A distraction-free IDE for your prompts. Features a Live Preview card, horizontal Variable Toolbar for quick insertion of placeholders like [target_audience], and real-time word/reading-time statistics.

🐛 Intelligent Debugger
A diagnostic tool that scores your prompts based on industry-standard engineering principles. It analyzes Clarity, Specificity, and Constraints, providing a visual "Health Ring" score and actionable "Quick Fix" chips.

🧪 AI Simulator
Test your prompts in a cost-free playground. Simulate different AI personalities (Creative, Strict, Developer) and adjust Temperature using a haptic-style slider to see how response randomness changes.

📚 Interactive Tutor
A gamified learning path with two modes:

Text Tutoring: A conversational, iMessage-style chat interface that walks you through prompt construction step-by-step.

Video Tutoring: A premium "Cinema Mode" video player with curated playlists for mastering AI tools.

🏗️ Visual Pipeline Builder
A full-screen, infinite canvas for designing complex AI workflows. Drag-and-drop nodes to visualize the flow from Input → Processing → Output.

🎨 Design Philosophy (iOS Design Language)
This project has been refactored from a standard website into a premium mobile experience using the following design principles:

Glassmorphism: Deep backdrop blurs (24px) and translucent borders mimic the iOS Control Center.

Mesh Gradients: Dynamic, GPU-accelerated pastel backgrounds for a modern, fluid feel.

Haptic Physics: Every button and card features active: scale(0.96) transforms to simulate physical tactile feedback.

Bottom Navigation: A floating dock navigation bar designed for effortless thumb-reach.

Action Sheets: Native-style bottom sheets for detail views and settings to maintain a mobile-first context.

🚀 Tech Stack
Frontend: Vanilla JavaScript (ES6+), HTML5, CSS3.

Icons: Lucide Icons (Thin-stroke minimalist set).

Typography: SF Pro / System Font Stack.

Persistence: localStorage for cross-session data saving (Your prompts stay on your device).

Animations: CSS Keyframes & Cubic-Bezier spring curves.

📲 Installation & Live Access
Prompt Vault is optimized to be used as a standalone mobile application.

Live Android APK: Download here

Web Version: Open the project in any mobile browser.

PWA (Optional): Add to Home Screen on iOS for a full-screen, status-bar-integrated experience.

🛠️ Project Structure
Plaintext
PromptVault/
├── index.html            # Dashboard & Onboarding logic
├── vault.html            # The Prompt Library
├── lab.html              # The Prompt IDE
├── debugger.html         # Prompt Diagnostic tool
├── simulator.html        # AI Response Playground
├── tutor.html            # Learning Hub
├── pipeline.html         # Visual Workflow Builder
├── login.html            # Auth & Splash Screen
└── assets/
    ├── css/
    │   └── styles.css    # Global iOS Theme & UI System
    └── js/
        └── app.js        # Core App Shell & View Router
👤 Author
Young Labs 

Note: This is a production-quality local demo. All prompt data and progress are stored locally in your browser's memory to ensure maximum privacy and instant performance.
