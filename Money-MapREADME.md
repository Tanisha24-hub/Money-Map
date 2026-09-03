MoneyMap — Personal Finance Dashboard
A React-based personal finance dashboard for tracking transactions, visualizing spending, and managing financial data — built with reusable components and a fast Vite setup.
Why I built this
Most budgeting tools are either too simple (a spreadsheet) or too complex (full banking apps). MoneyMap aims for something in between: a clean, component-driven dashboard that's easy to extend and actually pleasant to use for tracking day-to-day finances.
Features
Reusable React components for transactions, financial summaries, and charts
Transaction filtering by category, date, payment method, and search
Role-based views for different levels of access/detail
CSV/JSON export of transaction data
localStorage persistence — data stays saved across sessions without a backend
Tech Stack
Frontend: React, JavaScript, Vite
Storage: Browser localStorage
How to Run
```bash
# Clone the repo
git clone https://github.com/Tanisha24-hub/MoneyMap.git
cd MoneyMap

# Install dependencies
npm install

# Start the dev server
npm run dev
```
(Update the repo URL above once pushed, and confirm these commands match your actual package.json scripts.)
Screenshots
(Add 1-2 screenshots or a GIF of the dashboard here — this is one of the highest-impact things you can add, since it lets visitors see the UI without cloning the repo.)
Future Improvements
Replace localStorage with a backend (e.g., Firebase or a REST API) for persistence across devices
Add budget-setting and spending-alert features
Add unit tests for core components
