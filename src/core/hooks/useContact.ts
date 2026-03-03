import { contactService } from '@/core/services';
import type { ContactMessageDTO, ReservationDTO } from '@/core/types/api.types';
import { useCallback, useState } from 'react';

interface UseContactFormReturn {
  isSubmitting: boolean;
  isSuccess: boolean;
  error: Error | null;
  ticketId: string | null;
  sendMessage: (data: ContactMessageDTO) => Promise<void>;
  reset: () => void;
}

export function useContactForm(): UseContactFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const sendMessage = useCallback(async (data: ContactMessageDTO) => {
    try {
      setIsSubmitting(true);
      setError(null);
      setIsSuccess(false);

      const response = await contactService.sendMessage(data);

      if (response.success) {
        setIsSuccess(true);
        setTicketId(response.data.ticketId || null);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to send message'),
      );
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsSubmitting(false);
    setIsSuccess(false);
    setError(null);
    setTicketId(null);
  }, []);

  return {
    isSubmitting,
    isSuccess,
    error,
    ticketId,
    sendMessage,
    reset,
  };
}

interface UseReservationFormReturn {
  isSubmitting: boolean;
  isSuccess: boolean;
  error: Error | null;
  reservationId: string | null;
  confirmationCode: string | null;
  createReservation: (data: ReservationDTO) => Promise<void>;
  checkAvailability: (
    date: string,
    time: string,
    guests: number,
  ) => Promise<boolean>;
  reset: () => void;
}

export function useReservationForm(): UseReservationFormReturn {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [reservationId, setReservationId] = useState<string | null>(null);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const createReservation = useCallback(async (data: ReservationDTO) => {
    try {
      setIsSubmitting(true);
      setError(null);
      setIsSuccess(false);

      const response = await contactService.createReservation(data);

      if (response.success) {
        setIsSuccess(true);
        setReservationId(response.data.reservationId);
        setConfirmationCode(response.data.confirmationCode);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to create reservation'),
      );
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const checkAvailability = useCallback(
    async (date: string, time: string, guests: number): Promise<boolean> => {
      try {
        const response = await contactService.checkAvailability(
          date,
          time,
          guests,
        );
        return response.success && response.data.available;
      } catch (err) {
        console.error('Availability check failed:', err);
        return false;
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setIsSubmitting(false);
    setIsSuccess(false);
    setError(null);
    setReservationId(null);
    setConfirmationCode(null);
  }, []);

  return {
    isSubmitting,
    isSuccess,
    error,
    reservationId,
    confirmationCode,
    createReservation,
    checkAvailability,
    reset,
  };
}

interface UseReservationDetailsReturn {
  reservation: (ReservationDTO & { status: string }) | null;
  isLoading: boolean;
  error: Error | null;
  fetchReservation: (confirmationCode: string) => Promise<void>;
  cancelReservation: (confirmationCode: string) => Promise<void>;
}

export function useReservationDetails(): UseReservationDetailsReturn {
  const [reservation, setReservation] = useState<
    (ReservationDTO & { status: string }) | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchReservation = useCallback(async (confirmationCode: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await contactService.getReservation(confirmationCode);

      if (response.success) {
        setReservation(response.data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to fetch reservation'),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const cancelReservation = useCallback(async (confirmationCode: string) => {
    try {
      setIsLoading(true);
      setError(null);

      await contactService.cancelReservation(confirmationCode);
      setReservation(null);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to cancel reservation'),
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    reservation,
    isLoading,
    error,
    fetchReservation,
    cancelReservation,
  };
}
