import { withApiHandler } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { getReservations } from '@/core/reservations/services/get-reservations';

export const GET = withApiHandler(async () => {
  const reservations = await getReservations();
  return ApiResponse.success(reservations);
});
