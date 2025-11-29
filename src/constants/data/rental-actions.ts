enum RentalActionsEnum {
  DRAFT = 'Draft',
  RESERVED = 'Reserved',
  CANCELED = 'Canceled',
  MOVED_IN = 'Moved In',
  SCHEDULED_MOVE_OUT = 'Schedule move out',
  MOVED_OUT = 'Moved Out',
}
enum DraftRentalActionsEnum {
  CONTINUE = 'Continue',
  CANCEL = 'Cancel Reservation',
}
enum ReservedRentalActionsEnum {
  CANCEL = 'Cancel Reservation',
  CHANGE_MOVE_IN = 'Change Move In Date',
  CHANGE_UNIT_SELECTION = 'Change Unit Selection',
}
enum MoveInRentalActionsEnum {
  SCHEDULE_MOVE_OUT = 'Schedule Move Out',
  TRANSFER_UNIT = 'Transfer Unit',
  CHANGE_RENT_RATE = 'Change Rent Rate',
}
enum ScheduledMoveOutRentalActionsEnum {
  CHANGE_MOVE_OUT = 'Change Move Out Date',
  CANCEL_MOVE_OUT = 'Cancel Move Out',
  TRANSFER_UNIT = 'Transfer Unit',
  CHANGE_RENT_RATE = 'Change Rent Rate',
}
enum MoveOutRentalActionsEnum {
  RESERVE_MOVE_OUT = 'Reverse Move Out',
}

const rentalActions = {
  [RentalActionsEnum.RESERVED]: [
    { title: ReservedRentalActionsEnum.CANCEL },
    { title: ReservedRentalActionsEnum.CHANGE_MOVE_IN },
    { title: ReservedRentalActionsEnum.CHANGE_UNIT_SELECTION },
  ],
  [RentalActionsEnum.MOVED_IN]: [
    { title: MoveInRentalActionsEnum.SCHEDULE_MOVE_OUT },
    { title: MoveInRentalActionsEnum.TRANSFER_UNIT },
    { title: MoveInRentalActionsEnum.CHANGE_RENT_RATE },
  ],
  [RentalActionsEnum.SCHEDULED_MOVE_OUT]: [
    { title: ScheduledMoveOutRentalActionsEnum.CHANGE_MOVE_OUT },
    { title: ScheduledMoveOutRentalActionsEnum.CANCEL_MOVE_OUT },
    { title: ScheduledMoveOutRentalActionsEnum.TRANSFER_UNIT },
    { title: ScheduledMoveOutRentalActionsEnum.CHANGE_RENT_RATE },
  ],
  [RentalActionsEnum.MOVED_OUT]: [
    { title: MoveOutRentalActionsEnum.RESERVE_MOVE_OUT },
  ],
  [RentalActionsEnum.DRAFT]: [
    { title: DraftRentalActionsEnum.CONTINUE },
    { title: DraftRentalActionsEnum.CANCEL },
  ],
};

export {
  rentalActions,
  RentalActionsEnum,
  DraftRentalActionsEnum,
  ReservedRentalActionsEnum,
  MoveInRentalActionsEnum,
  ScheduledMoveOutRentalActionsEnum,
  MoveOutRentalActionsEnum,
};
