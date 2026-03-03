import { httpClient } from '@/core/lib/http-client';
import type {
  ApiResponse,
  ContactMessageDTO,
  ReservationDTO,
} from '@/core/types/api.types';

interface ContactResponse {
  message: string;
  ticketId?: string;
}

interface ReservationResponse {
  message: string;
  reservationId: string;
  confirmationCode: string;
}

export const contactService = {
  async sendMessage(
    data: ContactMessageDTO,
  ): Promise<ApiResponse<ContactResponse>> {
    return httpClient.post<ContactResponse, ContactMessageDTO>(
      '/contact/message',
      data,
    );
  },

  async createReservation(
    data: ReservationDTO,
  ): Promise<ApiResponse<ReservationResponse>> {
    return httpClient.post<ReservationResponse, ReservationDTO>(
      '/reservations',
      data,
    );
  },

  async checkAvailability(
    date: string,
    time: string,
    guests: number,
  ): Promise<ApiResponse<{ available: boolean }>> {
    return httpClient.get<{ available: boolean }>(
      '/reservations/availability',
      {
        params: { date, time, guests },
      },
    );
  },

  async getReservation(
    confirmationCode: string,
  ): Promise<ApiResponse<ReservationDTO & { status: string }>> {
    return httpClient.get<ReservationDTO & { status: string }>(
      `/reservations/${confirmationCode}`,
    );
  },

  async cancelReservation(
    confirmationCode: string,
  ): Promise<ApiResponse<{ message: string }>> {
    return httpClient.delete<{ message: string }>(
      `/reservations/${confirmationCode}`,
    );
  },
};
