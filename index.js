/**
 * This script sets up an incoming payment on a receiving wallet address,
 * and a quote on the sending wallet address (after getting grants for both of the resources).
 *
 * The final step is asking for an outgoing payment grant for the sending wallet address.
 * Since this needs user interaction, you will need to navigate to the URL, and accept the interactive grant.
 *
 * To start, please add the variables for configuring the client & the wallet addresses for the payment.
 */

import {
  createAuthenticatedClient,
  OpenPaymentsClientError,
  isFinalizedGrant,
} from "@interledger/open-payments";
import readline from "readline/promises";
import express from "express";

(async () => {
  // Client configuration
  const PRIVATE_KEY_PATH = "private.key";
  const KEY_ID = "";

  // Make sure the wallet addresses starts with https:// (not $)
  const CLIENT_WALLET_ADDRESS_URL = "";
  const SENDING_WALLET_ADDRESS_URL = "";
  const RECEIVING_WALLET_ADDRESS_URL = "";

  const client = await createAuthenticatedClient({
    walletAddressUrl: CLIENT_WALLET_ADDRESS_URL,
    keyId: KEY_ID,
    privateKey: PRIVATE_KEY_PATH,
  });

  // Step 1: Get the sending and receiving wallet addresses
  // Step 2: Get a grant for the incoming payment, so we can create the incoming payment on the receiving wallet address
  // Step 3: Create the incoming payment. This will be where funds will be received.
  // Step 4: Get a quote grant, so we can create a quote on the sending wallet address
  // Step 5: Create a quote, this gives an indication of how much it will cost to pay into the incoming payment
  // Step 6: Start the grant process for the outgoing payments.
  // This is an interactive grant: the user (in this case, you) will need to accept the grant by navigating to the outputted link.
  // Step 7: Finally, create the outgoing payment on the sending wallet address.
  // This will make a payment from the outgoing payment to the incoming one (over ILP)
})();
