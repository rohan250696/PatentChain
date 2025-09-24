# PatentChain "Failed to Fetch" Error - Troubleshooting Guide

## 🚨 Problem Summary

You're encountering a "Failed to fetch" error when trying to create IP records. This is a common issue in Internet Computer (ICP) development that usually indicates connectivity problems between your frontend and the blockchain canister.

## 🔧 Solutions Applied

### 1. Enhanced Error Handling
- ✅ Added comprehensive error logging in `ic-agent.ts`
- ✅ Improved error messages with specific guidance
- ✅ Added network configuration debugging

### 2. Network Configuration Fix
- ✅ Changed default network from "local" to "ic" (mainnet)
- ✅ Added configuration logging to help debug network issues

### 3. Diagnostic Tools Created
- ✅ Created `lib/diagnostics.ts` - Comprehensive canister diagnostics
- ✅ Created `app/diagnostics/page.tsx` - Web-based diagnostic interface
- ✅ Added step-by-step testing for authentication, actor creation, and queries

## 🎯 How to Fix the Issue

### Step 1: Access the Diagnostics Page
1. Navigate to: `http://localhost:3000/diagnostics`
2. Click "Run Diagnostics" to see detailed error information
3. Check the logs to identify the specific issue

### Step 2: Check Your Network Configuration

The most common causes are:

#### Option A: Using Local Development (dfx)
If you want to use local development:
1. Make sure dfx is running: `dfx start`
2. Deploy your canister: `dfx deploy`
3. Create `.env.local` file with:
```bash
NEXT_PUBLIC_DFX_NETWORK=local
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=your-local-canister-id
```

#### Option B: Using IC Mainnet (Recommended)
The code now defaults to mainnet. You need:
1. A deployed canister on IC mainnet
2. The correct canister ID
3. Update the canister ID in your environment

### Step 3: Environment Configuration

Create a `.env.local` file in your project root:

```bash
# For IC Mainnet (Recommended)
NEXT_PUBLIC_DFX_NETWORK=ic
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=your-actual-canister-id
NEXT_PUBLIC_INTERNET_IDENTITY_CANISTER_ID=rdmx6-jaaaa-aaaaa-aaadq-cai

# For Local Development
# NEXT_PUBLIC_DFX_NETWORK=local
# NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=your-local-canister-id
```

### Step 4: Deploy Your Canister (If Not Already Done)

If you don't have a deployed canister:

#### For IC Mainnet:
```bash
# Install dfx
sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"

# Create new project
dfx new patentchain
cd patentchain

# Deploy to mainnet
dfx deploy --network ic

# Get your canister ID
dfx canister id patentchain_backend --network ic
```

#### For Local Development:
```bash
# Start dfx
dfx start

# Deploy locally
dfx deploy

# Get your canister ID
dfx canister id patentchain_backend
```

## 🔍 Diagnostic Information

The enhanced error handling now provides:

1. **Network Configuration Logging**: Shows current network and canister IDs
2. **Specific Error Guidance**: Explains what "Failed to fetch" means
3. **Step-by-step Testing**: Tests authentication, actor creation, and queries
4. **Detailed Error Information**: Shows error names, messages, and stacks

## 🚀 Quick Fix Commands

### If using IC Mainnet:
```bash
# Create .env.local
echo "NEXT_PUBLIC_DFX_NETWORK=ic" > .env.local
echo "NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=your-canister-id" >> .env.local

# Restart your dev server
npm run dev
```

### If using Local Development:
```bash
# Start dfx in one terminal
dfx start

# In another terminal, deploy
dfx deploy

# Create .env.local
echo "NEXT_PUBLIC_DFX_NETWORK=local" > .env.local
echo "NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=\$(dfx canister id patentchain_backend)" >> .env.local

# Restart your dev server
npm run dev
```

## 📊 What the Diagnostics Will Show

When you run the diagnostics, you'll see:

1. ✅ **Authentication Test**: Whether Internet Identity login works
2. ✅ **Actor Creation Test**: Whether the canister actor can be created
3. ✅ **Query Test**: Whether basic queries work (listAllIPs)
4. ✅ **Network Config**: Current network and canister IDs
5. ✅ **IP Record Creation Test**: Whether you can create new records

## 🎯 Expected Results

After fixing the configuration:
- Authentication should work (✅ green checkmark)
- Actor creation should succeed
- Basic queries should return results
- IP record creation should work without "Failed to fetch" errors

## 📞 Next Steps

1. **Run Diagnostics**: Visit `/diagnostics` to see current status
2. **Check Network Config**: Verify you're using the right network and canister ID
3. **Deploy Canister**: If needed, deploy your canister to IC mainnet
4. **Test Again**: Try creating an IP record after fixing configuration

## 🔗 Additional Resources

- [Internet Computer Documentation](https://internetcomputer.org/docs/)
- [Dfinity Agent Documentation](https://agent-js.icp.xyz/)
- [Internet Identity Documentation](https://internetcomputer.org/docs/current/developer-docs/integrations/internet-identity/)

---

**The key issue is likely that your canister is not deployed or the canister ID is incorrect. Use the diagnostics page to identify the exact problem and follow the appropriate solution above.**
