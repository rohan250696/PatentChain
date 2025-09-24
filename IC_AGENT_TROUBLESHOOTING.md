# IC Agent Troubleshooting Guide

## Overview
This document provides a comprehensive guide for troubleshooting Internet Computer (IC) agent issues in the PatentChain application, specifically focusing on canister deployment, authentication, and network connectivity problems.

## Table of Contents
1. [Common Error Scenarios](#common-error-scenarios)
2. [DFX Tool Issues](#dfx-tool-issues)
3. [Canister Deployment Issues](#canister-deployment-issues)
4. [Authentication Problems](#authentication-problems)
5. [Network Configuration](#network-configuration)
6. [Motoko Compilation Errors](#motoko-compilation-errors)
7. [Step-by-Step Solutions](#step-by-step-solutions)
8. [Verification Steps](#verification-steps)

## Common Error Scenarios

### 1. Canister Not Found Error
```
AgentHTTPResponseError: Server returned an error:
  Code: 400 (Bad Request)
  Body: Canister bd3sg-teaaa-aaaaa-qaaba-cai does not belong to any subnet.
```

**Root Cause**: The canister ID doesn't exist on the network or is not properly deployed.

**Solution**: 
- Verify canister deployment status
- Update environment variables with correct canister ID
- Ensure dfx is running and canister is installed

### 2. Certificate Verification Error
```
Invalid delegation: Invalid canister signature: IcCanisterSignature signature could not be verified
```

**Root Cause**: Authentication issues with Internet Identity or improper identity setup.

**Solution**:
- Use anonymous identity for local development
- Ensure proper Internet Identity configuration for production
- Check authentication flow and identity provider URLs

### 3. DFX Color Output Error
```
thread 'main' panicked at src/dfx/src/main.rs:94:18:
Failed to set stderr output color.: ColorOutOfRange
```

**Root Cause**: Terminal color configuration issues with dfx tool.

### 4. Mock Implementation Issue
```
New IP registrations not showing up on dashboard
Only seeing old IP records, new ones not appearing
```

**Root Cause**: `createIpRecord` function using mock implementation instead of real blockchain storage.

**Solution**:
- Remove mock implementation from `createIpRecord` function
- Ensure real canister calls are being made
- Verify IP records are actually stored on blockchain

**Solution**: Use `export TERM=xterm-mono` before running dfx commands.

## DFX Tool Issues

### Problem: DFX Commands Failing with Color Errors

**Symptoms**:
- dfx commands panic with color output errors
- Cannot build or deploy canisters
- Terminal color configuration conflicts

**Solution**:
```bash
# Set terminal to monochrome mode
export TERM=xterm-mono

# Run dfx commands with the environment variable
export TERM=xterm-mono && dfx build ip_registry
export TERM=xterm-mono && dfx canister install ip_registry
export TERM=xterm-mono && dfx canister status --all
```

**Alternative**: Add to your shell profile:
```bash
# Add to ~/.zshrc or ~/.bashrc
alias dfx='TERM=xterm-mono dfx'
```

## Canister Deployment Issues

### Problem: Canister Not Deployed

**Symptoms**:
- 400 Bad Request errors
- "does not belong to any subnet" errors
- Canister ID not found

**Solution**:

1. **Check dfx status**:
```bash
export TERM=xterm-mono && dfx ping
export TERM=xterm-mono && dfx canister status --all
```

2. **Deploy canister**:
```bash
export TERM=xterm-mono && dfx canister create ip_registry --no-wallet
export TERM=xterm-mono && dfx build ip_registry
export TERM=xterm-mono && dfx canister install ip_registry
```

3. **Update environment variables**:
```bash
# Update .env file with correct canister ID
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=uqqxf-5h777-77774-qaaaa-cai
```

4. **Restart development server**:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

## Authentication Problems

### Problem: Certificate Verification Failed

**Symptoms**:
- "Invalid delegation" errors
- "certificate verification failed" errors
- Authentication flow issues

**Solution**:

1. **For Local Development** - Use Anonymous Identity:
```typescript
// In ic-agent.ts
if (DFX_NETWORK === "local") {
  const { AnonymousIdentity } = await import("@dfinity/agent");
  this.identity = new AnonymousIdentity();
}
```

2. **For Production** - Use Internet Identity:
```typescript
// In ic-agent.ts
const identityProviderUrl = "https://identity.ic0.app";
```

3. **Auto-initialization for Local Development**:
```typescript
// Automatically create anonymous identity
if (!this.identity && DFX_NETWORK === "local") {
  const { AnonymousIdentity } = await import("@dfinity/agent");
  this.identity = new AnonymousIdentity();
}
```

## Network Configuration

### Local Development Setup

**Environment Variables**:
```bash
# .env file
NEXT_PUBLIC_DFX_NETWORK=local
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=uqqxf-5h777-77774-qaaaa-cai
NEXT_PUBLIC_INTERNET_IDENTITY_CANISTER_ID=rdmx6-jaaaa-aaaaa-aaadq-cai
```

**DFX Configuration**:
```json
// dfx.json
{
  "version": 1,
  "canisters": {
    "ip_registry": {
      "main": "src/ip_registry/main.mo",
      "type": "motoko"
    }
  },
  "networks": {
    "local": {
      "bind": "127.0.0.1:4943",
      "type": "ephemeral"
    }
  }
}
```

### Production Setup

**Environment Variables**:
```bash
NEXT_PUBLIC_DFX_NETWORK=ic
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=your-production-canister-id
NEXT_PUBLIC_INTERNET_IDENTITY_CANISTER_ID=rdmx6-jaaaa-aaaaa-aaadq-cai
```

## Motoko Compilation Errors

### Problem: Motoko Code Won't Compile

**Common Errors**:
- `type error [M0220], this actor or actor class should be declared persistent`
- `type error [M0219], this declaration is currently implicitly transient`
- `type error [M0057], unbound variable msg`

**Solution**:

1. **Use Persistent Actor**:
```motoko
persistent actor IPRegistry {
  // Actor body
}
```

2. **Remove Redundant Stable Keywords**:
```motoko
// In persistent actors, variables are implicitly stable
var nextIpId: Nat = 1;
var ipRecords: [(IpID, IpRecordPublic)] = [];
```

3. **Fix Caller Function**:
```motoko
// Use placeholder for local development
private func getCaller(): Principal {
  Principal.fromText("2vxsx-fae");
};
```

4. **Fix Arithmetic Operations**:
```motoko
// Use := instead of +=
nextIpId := nextIpId + 1;
```

## Step-by-Step Solutions

### Complete Fix for IC Agent Issues

1. **Fix DFX Color Issues**:
```bash
export TERM=xterm-mono
```

2. **Deploy Canister**:
```bash
export TERM=xterm-mono && dfx start --background
export TERM=xterm-mono && dfx canister create ip_registry --no-wallet
export TERM=xterm-mono && dfx build ip_registry
export TERM=xterm-mono && dfx canister install ip_registry
```

3. **Update Environment Variables**:
```bash
# Update .env file
NEXT_PUBLIC_IP_REGISTRY_CANISTER_ID=uqqxf-5h777-77774-qaaaa-cai
```

4. **Fix Authentication**:
```typescript
// Use anonymous identity for local development
if (DFX_NETWORK === "local") {
  const { AnonymousIdentity } = await import("@dfinity/agent");
  this.identity = new AnonymousIdentity();
}
```

5. **Restart Development Server**:
```bash
npm run dev
```

## Verification Steps

### 1. Check DFX Status
```bash
export TERM=xterm-mono && dfx ping
export TERM=xterm-mono && dfx canister status --all
```

### 2. Test Canister Functionality
```bash
export TERM=xterm-mono && dfx canister call ip_registry listAllIPs
export TERM=xterm-mono && dfx canister call ip_registry createIpRecord '("Test", "Description", "hash123")'
```

### 3. Verify Environment Variables
```bash
cat .env | grep CANISTER_ID
```

### 4. Test Application
- Open the application in browser
- Try to create an IP record
- Check browser console for errors
- Verify file upload functionality

### 5. Debug Mock Implementation Issue
If new IP registrations aren't showing up on dashboard:

1. **Check if mock implementation is being used**:
   ```bash
   # Look for this in browser console:
   "Using mock canister for development"
   "Created mock IP record with ID: ..."
   ```

2. **Verify real canister calls**:
   ```bash
   # Should see this in browser console:
   "Using real canister for development"
   "Actor obtained, calling createIpRecord..."
   "Created IP record with ID: ..."
   ```

3. **Check blockchain storage**:
   ```bash
   export TERM=xterm-mono && dfx canister call ip_registry listAllIPs
   # Should show all registered IPs including new ones
   ```

4. **Fix mock implementation**:
   - Remove mock code from `createIpRecord` function
   - Ensure real canister calls are made
   - Restart development server

## Troubleshooting Checklist

- [ ] DFX is running (`dfx ping` returns healthy)
- [ ] Canister is deployed (`dfx canister status --all` shows running)
- [ ] Environment variables are correct (check `.env` file)
- [ ] Development server is restarted after env changes
- [ ] Authentication is properly configured for local development
- [ ] Motoko code compiles without errors
- [ ] Canister functions work with direct dfx calls
- [ ] No mock implementations are being used (check `createIpRecord` function)
- [ ] IP records are actually stored on blockchain (verify with `listAllIPs`)

## Common Commands Reference

```bash
# Start dfx
export TERM=xterm-mono && dfx start --background

# Check status
export TERM=xterm-mono && dfx canister status --all

# Build canister
export TERM=xterm-mono && dfx build ip_registry

# Install canister
export TERM=xterm-mono && dfx canister install ip_registry

# Test canister
export TERM=xterm-mono && dfx canister call ip_registry listAllIPs

# Create IP record
export TERM=xterm-mono && dfx canister call ip_registry createIpRecord '("Title", "Description", "hash")'
```

## Environment-Specific Notes

### Local Development
- Use anonymous identity for authentication
- Canister ID: `uqqxf-5h777-77774-qaaaa-cai`
- Network: `local`
- Host: `http://localhost:4943`

### Production
- Use Internet Identity for authentication
- Deploy canister to IC mainnet
- Network: `ic`
- Host: `https://icp-api.io`

## Support

If you continue to experience issues:

1. Check the browser console for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure dfx is running and canister is deployed
4. Test canister functionality with direct dfx calls
5. Check network connectivity and firewall settings

## Version Information

- DFX Version: 0.29.1
- Motoko Version: Latest
- IC Agent Version: Latest
- Node.js Version: 18+

---

*Last Updated: September 25, 2024*
*Document Version: 1.0*
