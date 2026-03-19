const VAPI_API_URL = "https://api.vapi.ai";

export interface VapiCallOptions {
  phoneNumber: string;
  assistantId?: string;
  assistantOverrides?: {
    firstMessage?: string;
    systemPrompt?: string;
  };
  phoneNumberId: string;
  metadata?: Record<string, string>;
}

async function getAssistant(assistantId: string) {
  const res = await fetch(`${VAPI_API_URL}/assistant/${assistantId}`, {
    headers: {
      Authorization: `Bearer ${process.env.VAPI_API_KEY}`,
    },
  });
  if (!res.ok) return null;
  return res.json();
}

export async function createOutboundCall(options: VapiCallOptions) {
  const payload: Record<string, unknown> = {
    phoneNumberId: options.phoneNumberId,
    customer: { number: options.phoneNumber },
    metadata: options.metadata,
  };

  if (options.assistantId) {
    payload.assistantId = options.assistantId;

    const overrides: Record<string, unknown> = {};

    if (options.assistantOverrides?.firstMessage) {
      overrides.firstMessage = options.assistantOverrides.firstMessage;
    }

    if (options.assistantOverrides?.systemPrompt) {
      // Fetch the assistant's existing model config so we can inherit provider/model/settings
      const assistant = await getAssistant(options.assistantId);
      const baseModel = assistant?.model ?? {};

      overrides.model = {
        ...baseModel,
        messages: [
          {
            role: "system",
            content: options.assistantOverrides.systemPrompt,
          },
        ],
      };
    }

    if (Object.keys(overrides).length > 0) {
      payload.assistantOverrides = overrides;
    }
  }

  const res = await fetch(`${VAPI_API_URL}/call`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.VAPI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Vapi API error: ${error}`);
  }

  return res.json();
}
