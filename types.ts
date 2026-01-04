
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  TECHNICIAN = 'TECHNICIAN',
  ADMIN = 'ADMIN'
}

export enum ServiceType {
  PLUMBING = 'سباكة',
  ELECTRICAL = 'كهرباء',
  AC = 'تكييف',
  CLEANING = 'تنظيف',
  CARPENTRY = 'نجارة',
  PAINTING = 'دهانات'
}

export enum RequestStatus {
  PENDING = 'قيد الانتظار',
  ASSIGNED = 'تم التعيين',
  IN_PROGRESS = 'جاري العمل',
  COMPLETED = 'مكتمل',
  CANCELLED = 'ملغي'
}

export enum PaymentStatus {
  UNPAID = 'غير مدفوع',
  PAID = 'تم الدفع'
}

export enum PaymentMethod {
  CASH = 'نقدي',
  ONLINE = 'إلكتروني'
}

export interface MaintenanceRequest {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerLocation: {
    address: string;
    lat?: number;
    lng?: number;
  };
  techLocation?: {
    lat: number;
    lng: number;
    updatedAt: Date;
  };
  serviceType: ServiceType;
  description: string;
  mediaUrl?: string;
  estimatedCost: number;
  status: RequestStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  technicianId?: string;
  createdAt: Date;
  rating?: number; // 1-5
  review?: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  specialty: ServiceType[];
  rating: number;
}
