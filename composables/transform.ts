export enum OrderStatus {
  PENDING = 'P ',
  IN_PROGRESS = 'IP',
  PENDING_PICKUP = 'PP',
  PENDING_SHIPPING = 'PS',
  SHIPPING = 'S ',
  COMPLETED = 'C ',
  CANCELED = 'CA',
}

export const orderStatusTransform = (status: string) => {
  console.log(status);
  switch (status) {
    case OrderStatus.CANCELED:
      return 'Canceled';
    case OrderStatus.SHIPPING:
      return 'Shipping';
    case OrderStatus.COMPLETED:
      return 'Complete';
    case OrderStatus.PENDING_PICKUP:
      return 'Pending Collection';
    case OrderStatus.PENDING_SHIPPING:
      return 'Pending Ship';
    case OrderStatus.IN_PROGRESS:
      return 'In Progress';
    default:
      return 'Pending';
  }
};
