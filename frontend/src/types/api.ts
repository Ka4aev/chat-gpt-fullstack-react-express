export interface ApiError {
  status: number;
  message: string;
}

export class ApiException extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiException';
  }
}
