# Coordinate a small work queue

This finite example shows data protection, a remembered condition, and a clean worker shutdown.

## Complete example

```cpp [work-queue.cpp]
#include <cassert>
#include <condition_variable>
#include <mutex>
#include <queue>
#include <thread>
int main() {
    std::mutex mutex;
    std::condition_variable changed;
    std::queue<int> jobs;
    bool closed = false;
    int total = 0;
    std::jthread worker{[&] {
        for (;;) {
            std::unique_lock lock{mutex};
            changed.wait(lock, [&] { return closed || !jobs.empty(); });
            if (jobs.empty()) break; // closed and drained
            const int value = jobs.front();
            jobs.pop();
            lock.unlock();
            total += value; // only this worker writes total
        }
    }};
    {
        const std::lock_guard lock{mutex};
        jobs.push(10); jobs.push(20); jobs.push(30);
        closed = true;
    }
    changed.notify_one();
    worker.join();
    assert(total == 60);
}
```

The predicate checks state under the lock, so a notification before waiting is harmless. The worker removes a job while locked and performs work after unlocking. Closing does not discard queued work. join makes completion visible before total is read.

## Extend carefully

Multiple workers would need a different total strategy, such as per-worker sums or an additional synchronization protocol. A production queue needs capacity/backpressure, exception reporting, and a documented policy for shutdown and rejected submissions. jthread alone does not make waits stop-aware: this example uses its own closed flag. A condition_variable_any stop-token overload is another design option.

Do not return from main while a borrowed queue or mutex can still be accessed. Avoid calling unknown task code while holding the queue mutex.

See [condition variables](/library/condition_variable), [mutexes](/library/mutex), and [futures](/library/future).
