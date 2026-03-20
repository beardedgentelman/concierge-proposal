import { format } from 'date-fns';
import { MapPin, Calendar, Users } from 'lucide-react';

import { Card } from '@/common/ui/Card';

interface TripInfoHeaderProps {
  reservation: {
    destination: string;
    propertyName: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    member: {
      firstName: string;
      lastName: string;
      email: string;
    };
  };
}

export function TripInfoHeader({ reservation }: TripInfoHeaderProps) {
  return (
    <Card className="bg-linear-to-r from-orange-50 to-amber-50 border-orange-100">
      <div className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">
          {reservation.member.firstName} {reservation.member.lastName}
        </h2>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-orange-500 shrink-0" />
            {reservation.propertyName}, {reservation.destination}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-orange-500 shrink-0" />
            <time dateTime={reservation.checkIn}>{format(new Date(reservation.checkIn), 'MMM d')}</time> &ndash;{' '}
            <time dateTime={reservation.checkOut}>{format(new Date(reservation.checkOut), 'MMM d, yyyy')}</time>
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-orange-500 shrink-0" />
            {reservation.guests} guests
          </span>
        </div>
      </div>
    </Card>
  );
}
