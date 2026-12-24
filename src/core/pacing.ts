/** How evenly frames arrive. An average says 30 fps for a ride that stops for a fifth of a second every other second. */
export interface Pacing {
  p50: number;
  p95: number;
  /** Share of frames that came more than half a frame late, 0..1. */
  late: number;
  /** The longest wait for a frame, ms. */
  longest: number;
  ok: boolean;
}

/** More late frames than this share, or one wait of this many frames, and a player sees it. */
export const LATE_SHARE = 0.05, HITCH = 4;

/** `target` is the time one frame should take, ms. */
export function pacing(times: readonly number[], target: number): Pacing {
  const sorted = [...times].sort((a, b) => a - b), at = (p: number): number => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? 0;
  // One refresh missed at 30 fps takes exactly 1.5 frames. The millisecond keeps a rounding error from hiding it.
  const late = sorted.filter((t) => t > target * 1.5 - 1).length / Math.max(1, sorted.length), longest = sorted.at(-1) ?? 0;
  return { p50: at(0.5), p95: at(0.95), late, longest, ok: sorted.length > 0 && late <= LATE_SHARE && longest < target * HITCH };
}

type Sync = Pick<WebGL2RenderingContext, 'fenceSync' | 'getSyncParameter' | 'deleteSync' | 'flush' | 'SYNC_GPU_COMMANDS_COMPLETE' | 'SYNC_STATUS' | 'SIGNALED'>;
/**
 * How many frames the graphics chip is behind. Safari may go on asking for frames that the chip cannot finish and show only
 * the newest, and then every interval looks fine while the picture stutters. Used only during a device report.
 */
export class GpuLag {
  private fence: WebGLSync | null = null;
  private waited = 0;
  private readonly seen: number[] = [];
  /** Once per frame, after drawing. */
  frame(gl: Sync): void {
    if (this.fence) {
      this.waited++;
      if (gl.getSyncParameter(this.fence, gl.SYNC_STATUS) !== gl.SIGNALED) return;
      this.seen.push(this.waited); gl.deleteSync(this.fence); this.fence = null;
    }
    this.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); this.waited = 0;
    gl.flush();
  }
  end(gl: Sync): number {
    if (this.fence) { gl.deleteSync(this.fence); this.fence = null; }
    const s = [...this.seen, ...(this.waited > 30 ? [this.waited] : [])].sort((a, b) => a - b);
    return s[Math.min(s.length - 1, Math.floor(s.length * 0.95))] ?? 0;
  }
}
