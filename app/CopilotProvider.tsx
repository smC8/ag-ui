"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat } from "@copilotkit/react-ui";

// const API_URL = "http://localhost:3000";
const API_URL = "https://88d3-2405-201-e-11-8137-d9c2-4c5a-51d9.ngrok-free.app";
const JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDEiLCJ0ZW5hbnRJZCI6ImFhYWFhYWFhLTAwMDAtMDAwMC0wMDAwLTAwMDAwMDAwMDAwMSIsInJvbGUiOiJ0ZW5hbnRfYWRtaW4iLCJpYXQiOjE3ODAxMjM3MjN9.XEitMoPne8yWC4A_ppdbQ0Hnr5e7aib-R45Nt1wV2g8";

export default function CopilotProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* <CopilotKit runtimeUrl="/api/copilotkit" showDevConsole={false}>
        {children}
      </CopilotKit> */}

      <CopilotKit runtimeUrl={`${API_URL}/api/copilotkit`} headers={JWT ? { Authorization: `Bearer ${JWT}` } : {}} >
                {/* <CopilotChat
                  instructions="You are a helpful AI assistant."
                  labels={{ title: "Assistant", initial: "Hello! Ask me anything." }}
                /> */}
        {children}
      </CopilotKit>
      {/* Hide CopilotKit's floating web inspector button */}
      <style>{`cpk-web-inspector { display: none !important; }`}</style>
    </>
  );
}
