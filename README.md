# Frontend Web3 Assessment

A static portfolio page UI with placeholder components for wallet data. This project serves as a base template for candidates to implement wallet connection and data retrieval using Bittensor.


## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Assessment Task

### Objective

Implement wallet connection and data retrieval functionality using Bittensor. The UI components are already in place - you need to connect them to real data.

### Requirements

1. **Wallet Connection**
   - Implement wallet connection functionality (e.g., using Polkadot.js extension)
   - Handle connection state management
   - Store and display the connected wallet address

2. **Data Retrieval**
   - Retrieve TAO balance from the Bittensor network
   - Fetch staking information:
     - Total staked TAO
     - Number of active validators
     - Rewards earned
   - Display UID information (if applicable)

3. **State Management**
   - Properly handle connection/disconnection states
   - Manage loading states while fetching data
   - Handle errors appropriately (network errors, wallet not found, etc.)

4. **User Experience**
   - Provide clear feedback during connection process
   - Display error messages when something goes wrong
   - Ensure the UI updates reactively when wallet state changes


## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 18** - UI library

## Build

```bash
npm run build
```