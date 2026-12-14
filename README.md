# ChainConnect 

**A Decentralized Social App on Solana** 

ChainConnect is a **Web3-powered social network** that allows users to:  
- **Seamlessly log in** using Reown AppKit (Email/Social login, embedded wallets)  
- **Mint their profiles as NFTs** to prove ownership of digital identity  
- **Interact in token-gated communities** with Solana-based verification  
- **Swap tokens and on-ramp easily** within the app  

## 🚀 Features  
✅ **Reown AppKit Integration** - Social/Email login with embedded wallets  
✅ **On-Chain Profiles** - Users mint their identities as NFTs  
✅ **Solana-Powered** - Transactions and interactions happen on Solana  
✅ **Token-Gated Communities** - Only users with certain NFTs/tokens can access  

## 🛠️ Tech Stack  
- **Frontend**: React.js (Vite, TailwindCSS)  
- **Backend**: Node.js, Express.js  
- **Blockchain**: Solana, Reown AppKit  
- **Database (Optional)**: MongoDB (for storing metadata)  

## Project status
Early prototype. Currently implemented: an Express API skeleton (`server/`) with JWT and bcrypt helpers, Solana wallet/balance helpers, and user routes. Not yet implemented: the React client, Reown AppKit login, NFT minting (`scripts/mintNFT.js`, `scripts/deployContracts.js` are placeholders), token gating, and the `loginWithEmailOrSocial` / `createUserProfile` functions that `userController.js` calls (the endpoints currently return HTTP 500).

## 📦 Setup Instructions

Requires Node.js 18+.

```sh
git clone https://github.com/ToriEl-2640/ChainConnect.git
cd ChainConnect/server
cp .env.example .env   # set JWT_SECRET and SOLANA_RPC
npm install
npm start
```

API routes (mounted under `/api/users`):
- `POST /login`
- `POST /profile`
- `GET /:userId`
