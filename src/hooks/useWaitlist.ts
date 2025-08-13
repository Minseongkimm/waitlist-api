import { useState } from 'react';

interface WaitlistResponse {
  message: string;
  data: {
    id: string;
    email: string;
  };
}

interface WaitlistError {
  error: string;
}

export function useWaitlist() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const joinWaitlist = async (email: string, referCode?: string) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, referCode }),
      });

      const data: WaitlistResponse | WaitlistError = await response.json();

      if (!response.ok) {
        const errorData = data as WaitlistError;
        throw new Error(errorData.error);
      }

      const successData = data as WaitlistResponse;
      setSuccess(successData.message);
      return successData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setError(null);
    setSuccess(null);
  };

  return {
    joinWaitlist,
    isLoading,
    error,
    success,
    resetState,
  };
}
