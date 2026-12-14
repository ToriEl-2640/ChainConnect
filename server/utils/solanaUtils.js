const { Connection, Keypair, PublicKey } = require('@solana/web3.js');

const getConnection = () =>
  new Connection(process.env.SOLANA_RPC || 'https://api.devnet.solana.com', 'confirmed');

const createWallet = () => {
  const keypair = Keypair.generate();
  return { publicKey: keypair.publicKey.toBase58() };
};

const getBalance = async (publicKey) => {
  const balance = await getConnection().getBalance(new PublicKey(publicKey));
  return balance / 1e9;
};

// TODO (owner): loginWithEmailOrSocial and createUserProfile are required by
// controllers/userController.js but are not implemented yet.
module.exports = { createWallet, getBalance };
