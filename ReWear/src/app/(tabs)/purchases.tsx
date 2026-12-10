import { useMyReservationsController } from '@/controllers/useMyReservationsController';
import { MyReservationsView } from '@/views/screens/MyReservationsView';

export default function PurchasesRoute() {
  return <MyReservationsView {...useMyReservationsController()} />;
}
