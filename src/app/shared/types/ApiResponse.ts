export type ApiResponse<T> = {
  message: string;
  result: boolean;
  data: T;
};
