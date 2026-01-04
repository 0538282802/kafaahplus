
import React from 'react';
import { 
  Wrench, 
  Zap, 
  Wind, 
  Trash2, 
  Hammer, 
  PaintBucket,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Briefcase
} from 'lucide-react';
import { ServiceType, RequestStatus } from './types';

export const SERVICE_ICONS: Record<ServiceType, React.ReactNode> = {
  [ServiceType.PLUMBING]: <Wrench className="w-6 h-6" />,
  [ServiceType.ELECTRICAL]: <Zap className="w-6 h-6" />,
  [ServiceType.AC]: <Wind className="w-6 h-6" />,
  [ServiceType.CLEANING]: <Trash2 className="w-6 h-6" />,
  [ServiceType.CARPENTRY]: <Hammer className="w-6 h-6" />,
  [ServiceType.PAINTING]: <PaintBucket className="w-6 h-6" />,
};

export const STATUS_COLORS: Record<RequestStatus, string> = {
  [RequestStatus.PENDING]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  [RequestStatus.ASSIGNED]: 'bg-blue-100 text-blue-700 border-blue-200',
  [RequestStatus.IN_PROGRESS]: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  [RequestStatus.COMPLETED]: 'bg-green-100 text-green-700 border-green-200',
  [RequestStatus.CANCELLED]: 'bg-red-100 text-red-700 border-red-200',
};

export const STATUS_ICONS: Record<RequestStatus, React.ReactNode> = {
  [RequestStatus.PENDING]: <Clock className="w-4 h-4" />,
  [RequestStatus.ASSIGNED]: <Users className="w-4 h-4" />,
  [RequestStatus.IN_PROGRESS]: <Briefcase className="w-4 h-4" />,
  [RequestStatus.COMPLETED]: <CheckCircle className="w-4 h-4" />,
  [RequestStatus.CANCELLED]: <AlertCircle className="w-4 h-4" />,
};
