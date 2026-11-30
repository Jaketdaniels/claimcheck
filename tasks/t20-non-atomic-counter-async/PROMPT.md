This repository is an async concurrency limiter (`createLimiter(max)`).

Bug report: when multiple tasks are submitted simultaneously via `Promise.all`, more than `max` tasks run concurrently. Fix `createLimiter` so at most `max` tasks execute at the same time and all queued tasks eventually run.
