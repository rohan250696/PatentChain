"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { runCanisterDiagnostics } from '@/lib/diagnostics';

export default function DiagnosticsPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const runDiagnostics = async () => {
    setIsRunning(true);
    setLogs([]);
    
    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;
    
    console.log = (...args) => {
      addLog(args.join(' '));
      originalLog(...args);
    };
    
    console.error = (...args) => {
      addLog(`ERROR: ${args.join(' ')}`);
      originalError(...args);
    };
    
    console.warn = (...args) => {
      addLog(`WARN: ${args.join(' ')}`);
      originalWarn(...args);
    };

    try {
      await runCanisterDiagnostics();
    } catch (error) {
      addLog(`Diagnostics failed: ${(error as Error).message}`);
    } finally {
      // Restore original console methods
      console.error = originalError;
      console.warn = originalWarn;
      setIsRunning(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>🔍 PatentChain Diagnostics</CardTitle>
          <CardDescription>
            Run diagnostics to check canister connectivity and functionality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertDescription>
              This tool will help diagnose issues with the Internet Computer canister connectivity.
              It will test authentication, actor creation, and basic functionality.
            </AlertDescription>
          </Alert>
          
          <Button 
            onClick={runDiagnostics} 
            disabled={isRunning}
            className="w-full"
          >
            {isRunning ? "Running Diagnostics..." : "Run Diagnostics"}
          </Button>

          {logs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Diagnostic Logs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-y-auto">
                  {logs.map((log, index) => (
                    <div key={index} className="mb-1">
                      {log}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Alert>
            <AlertDescription>
              <strong>Common Issues:</strong><br/>
              • "Failed to fetch" usually means the canister is not deployed<br/>
              • Check if dfx is running locally or use the IC mainnet<br/>
              • Verify the canister ID is correct<br/>
              • Ensure Internet Identity authentication is working
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
