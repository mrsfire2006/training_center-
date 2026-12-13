export type SuccessResult<T> = {
  success: true;
  data: T;
  statusCode: number;
};

export type FailureResult = {
  success: false;
  message: string;
  statusCode: number;
};

export type Result<T> = SuccessResult<T> | FailureResult;

export class ServerResult {
  private constructor() {}

  static success<T>(data: T, statusCode = 200): Result<T> {
    return {
      success: true,
      data,
      statusCode,
    };
  }

  static failure(message: string, statusCode = 400): Result<never> {
    return {
      success: false,
      message,
      statusCode,
    };
  }
}
