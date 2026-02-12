export type Status = 'idle' | 'pending' | 'success' | 'error';

export interface State<TData> {
  status: Status;
  data: TData | null;
  error: Error | null;
}
