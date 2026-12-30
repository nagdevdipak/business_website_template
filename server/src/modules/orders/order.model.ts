import { model, Schema, type Types } from 'mongoose';

export const PAYMENT_STATUSES = ['pending', 'paid', 'failed', 'refunded'] as const;
export const ORDER_STATUSES = ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'] as const;

export interface IOrderItemSnapshot {
  bookId: Types.ObjectId;
  title: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface IOrder {
  orderNumber: string;
  userId?: Types.ObjectId;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: IOrderItemSnapshot[];
  subtotal: number;
  currency: string;
  paymentProvider: string;
  providerOrderId?: string;
  providerPaymentId?: string;
  paymentStatus: (typeof PAYMENT_STATUSES)[number];
  orderStatus: (typeof ORDER_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const orderItemSchema = new Schema<IOrderItemSnapshot>(
  {
    bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
    title: { type: String, required: true },
    unitPrice: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    customer: {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true, trim: true, index: true },
      phone: { type: String, required: true, trim: true },
    },
    shippingAddress: {
      line1: { type: String, required: true, trim: true },
      line2: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      postalCode: { type: String, required: true, trim: true },
      country: { type: String, required: true, trim: true, default: 'India' },
    },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: 'INR' },
    paymentProvider: { type: String, required: true, default: 'mock' },
    providerOrderId: { type: String, index: true },
    providerPaymentId: { type: String },
    paymentStatus: {
      type: String,
      enum: PAYMENT_STATUSES,
      default: 'pending',
      required: true,
      index: true,
    },
    orderStatus: {
      type: String,
      enum: ORDER_STATUSES,
      default: 'placed',
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

export const OrderModel = model<IOrder>('Order', orderSchema);
