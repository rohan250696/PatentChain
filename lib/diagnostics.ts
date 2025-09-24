import { icAgent } from './ic-agent';

export class CanisterDiagnostics {
  constructor() {
    // Use the singleton instance
  }

  async runDiagnostics(): Promise<void> {

    try {
      // Test 1: Check authentication
      const principal = await icAgent.login();
      if (principal) {
      } else {
        return;
      }

      // Test 2: Check actor creation
      const actor = await icAgent.createActor();
      if (actor) {
      } else {
        return;
      }

      // Test 3: Test basic query
      try {
        const ips = await icAgent.listAllIPs();
      } catch (error) {
      }

      // Test 4: Check network configuration

    } catch (error) {
      console.error("❌ Diagnostics failed:", (error as Error).message);
    }

  }

  async testCreateIpRecord(): Promise<void> {
    
    try {
      const testTitle = "Test Patent - " + new Date().toISOString();
      const testDescription = "This is a test patent record for diagnostics";
      const testHash = "test-hash-" + Math.random().toString(36);

      const result = await icAgent.createIpRecord(testTitle, testDescription, testHash);
      
      if (result) {
      } else {
      }
    } catch (error) {
      console.error("❌ Test failed:", (error as Error).message);
    }
  }
}

// Export function to run diagnostics
export async function runCanisterDiagnostics(): Promise<void> {
  const diagnostics = new CanisterDiagnostics();
  await diagnostics.runDiagnostics();
  await diagnostics.testCreateIpRecord();
}
