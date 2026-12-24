/** Keeps the screen on with the Screen Wake Lock API while a component is mounted. */
import { onMounted, onUnmounted, ref, type Ref } from "vue";

/**
 * Holds a screen wake lock for the lifetime of the calling component.
 *
 * @returns `isAwake`: `true` while the lock is held, `false` when it is not available, `null` before the first answer.
 */
export function useWakeLock(): { isAwake: Ref<boolean | null> } {
  /** Whether the lock is currently held. */
  const isAwake = ref<boolean | null>(null);
  /** The held lock, if any. */
  let sentinel: WakeLockSentinel | null = null;
  /** Whether the component is still mounted. */
  let isActive = false;
  /** Whether a lock request is waiting for an answer. */
  let isRequesting = false;

  /** Requests the lock unless it is already held or the page is hidden. */
  async function requestLock(): Promise<void> {
    if (isRequesting || document.visibilityState !== "visible") return;
    if (sentinel && !sentinel.released) return;

    isRequesting = true;
    try {
      const lock = await navigator.wakeLock.request("screen");

      // the component may have gone while waiting
      if (!isActive) {
        await lock.release();
        return;
      }
      sentinel = lock;
      isAwake.value = true;
      lock.addEventListener("release", () => (isAwake.value = false));
    } catch {
      // unsupported browser, insecure origin or power saving mode
      isAwake.value = false;
    } finally {
      isRequesting = false;
    }
  }

  onMounted(() => {
    isActive = true;
    // the browser drops the lock when the page is hidden, so take it again on return
    document.addEventListener("visibilitychange", requestLock);
    // some browsers only grant the lock after a user gesture
    document.addEventListener("click", requestLock);
    void requestLock();
  });

  onUnmounted(() => {
    isActive = false;
    document.removeEventListener("visibilitychange", requestLock);
    document.removeEventListener("click", requestLock);
    void sentinel?.release();
  });

  return { isAwake };
}
