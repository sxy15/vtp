export interface FlipOptions {
  el: string;
}

export class Flip {
  private el: string;
  private items: HTMLElement[] = [];
  private firstPositions: Map<HTMLElement, { top: number; left: number; width: number; height: number, transform: string, transition: string }> =
    new Map();

  constructor(options: FlipOptions) {
    this.el = options.el;
    this.first();
  }

  private first(): void {
    this.items = [
      ...document.querySelector(this.el)!.children,
    ] as HTMLElement[];
    this.firstPositions.clear();
    this.items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      this.firstPositions.set(item, {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        transform: item.style.transform,
        transition: item.style.transition,
      });
    });
  }

  private last(): Map<HTMLElement, { top: number; left: number; width: number; height: number }> {
    const lastPositions = new Map<HTMLElement, { top: number; left: number; width: number; height: number }>();
    this.items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      lastPositions.set(item, {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    });
    return lastPositions;
  }

  private invert(
    lastPositions: Map<HTMLElement, { top: number; left: number }>
  ): void {
    this.items.forEach((item) => {
      const firstPos = this.firstPositions.get(item);
      const lastPos = lastPositions.get(item);

      if (firstPos && lastPos) {
        const deltaTop = firstPos.top - lastPos.top;
        const deltaLeft = firstPos.left - lastPos.left;

        item.style.transform = `translate(${deltaLeft}px, ${deltaTop}px)`;
        item.style.transition = "none";

        // Force reflow
        item.getBoundingClientRect();
      }
    });
  }

  private playTransition(): void {
    this.items.forEach((item) => {
      item.style.transition = "transform 0.3s ease";
      item.style.transform = "translate(0, 0)";

      // Clean up transition after animation ends
      const handleTransitionEnd = () => {
        item.style.transition = "";
        item.style.transform = "";
        item.removeEventListener("transitionend", handleTransitionEnd);
        this.first();
      };

      item.addEventListener("transitionend", handleTransitionEnd);
    });
  }

  public play(): void {
    const lastPositions = this.last();
    this.invert(lastPositions);
    this.playTransition();
  }
}
