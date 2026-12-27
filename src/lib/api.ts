export interface ProjectEnquiryPayload {
  full_name: string;
  business_name?: string | null;
  email: string;
  country: string;
  service_required: string;
  estimated_budget?: string | null;
  project_description: string;
}

export interface EnquiryResponse {
  success: boolean;
  id?: string;
  error?: string;
}

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ||
  "http://localhost:3001";

export async function submitProjectEnquiry(
  payload: ProjectEnquiryPayload,
): Promise<EnquiryResponse> {
  const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    id?: string;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(
      data.error || "Could not submit your enquiry. Please try again.",
    );
  }

  return {
    success: Boolean(data.success),
    id: data.id,
  };
}
