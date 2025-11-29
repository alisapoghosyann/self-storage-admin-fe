export interface IESignResponse {
  eSignerId: number;
  eSignerEmail: string;
  eSignerStatus: 'viewed' | 'completed';
  eSignature: {
    isCompleted: boolean;
    eSignerProvider: 'Anvil';
    eSignatureRequestId: string;
    rentalId: number;
  }[];
}
