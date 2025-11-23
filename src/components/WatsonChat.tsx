"use client";

import { useEffect } from 'react';

declare global {
  interface Window {
    wxOConfiguration?: {
      orchestrationID: string;
      hostURL: string;
      rootElementID: string;
      deploymentPlatform: string;
      crn: string;
      chatOptions: {
        agentId: string;
        agentEnvironmentId: string;
      };
    };
    wxoLoader?: {
      init: () => void;
    };
  }
}

export default function WatsonChat() {
  useEffect(() => {
    // Set Watson Orchestrate configuration
    window.wxOConfiguration = {
      orchestrationID: process.env.NEXT_PUBLIC_WXO_ORCHESTRATION_ID || '',
      hostURL: process.env.NEXT_PUBLIC_WXO_HOST_URL || '',
      rootElementID: 'root',
      deploymentPlatform: 'ibmcloud',
      crn: process.env.NEXT_PUBLIC_WXO_CRN || '',
      chatOptions: {
        agentId: process.env.NEXT_PUBLIC_WXO_AGENT_ID || '',
        agentEnvironmentId: process.env.NEXT_PUBLIC_WXO_AGENT_ENV_ID || '',
      },
    };

    // Load Watson Orchestrate script
    const script = document.createElement('script');
    script.src = `${window.wxOConfiguration.hostURL}wxochat/wxoLoader.js?embed=true`;
    script.addEventListener('load', function () {
      if (window.wxoLoader) {
        window.wxoLoader.init();
      }
    });
    document.head.appendChild(script);

    // Cleanup
    return () => {
      script.remove();
    };
  }, []);

  return <div id="root" />;
}
