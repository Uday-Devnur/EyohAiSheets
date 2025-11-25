/**
 * A Promise implementation that executes callbacks synchronously.
 * Required for using Promise-based libraries in Google Sheets Custom Functions.
 */
export class SyncPromise<T> implements PromiseLike<T> {
  private value: T | undefined;
  private error: any;
  private status: 'pending' | 'resolved' | 'rejected' = 'pending';

  constructor(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void) => void) {
    executor(this.resolve.bind(this), this.reject.bind(this));
  }

  private resolve(value: T | PromiseLike<T>) {
    this.status = 'resolved';
    this.value = value as T;
  }

  private reject(reason: any) {
    this.status = 'rejected';
    this.error = reason;
  }

  then<TResult1 = T, TResult2 = never>(
    onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): PromiseLike<TResult1 | TResult2> {
    if (this.status === 'resolved' && onfulfilled) {
      try {
        const result = onfulfilled(this.value as T);
        return result instanceof SyncPromise ? result : new SyncPromise(res => res(result));
      } catch (e) {
        return new SyncPromise((_, rej) => rej(e));
      }
    }
    if (this.status === 'rejected' && onrejected) {
      try {
        const result = onrejected(this.error);
        return result instanceof SyncPromise ? result : new SyncPromise(res => res(result));
      } catch (e) {
        return new SyncPromise((_, rej) => rej(e));
      }
    }
    // If no handler, pass through
    return new SyncPromise((res, rej) => {
        if (this.status === 'resolved') res(this.value as any);
        else rej(this.error);
    });
  }
}