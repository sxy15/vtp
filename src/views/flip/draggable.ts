// draggable.ts
import { Flip } from "./flip";

const dragImage = new Image()
dragImage.crossOrigin = 'anonymous'
dragImage.src = 'https://image.zhihuishu.com/zhs_yufa_150820/b2cm/base1/202512/bba318f6fb804e12970eaa035fdd0e42.png'

export const draggable = () => {
  const list = document.querySelector(".flip-list") as HTMLElement;

  let flip: Flip;
  let sourceNode: HTMLElement | null = null;
  let indicator: HTMLElement | null = null;
  let lastTargetElement: HTMLElement | null = null;
  let lastInsertPosition: "before" | "after" | null = null;

  // 创建指示线元素
  const createIndicator = () => {
    const indicator = document.createElement("div");
    indicator.className = "flip-insert-indicator";
    indicator.style.position = "absolute";
    indicator.style.zIndex = "1000";
    indicator.style.pointerEvents = "none";
    indicator.style.opacity = "0";
    indicator.style.transition = "opacity 0.15s ease";
    return indicator;
  };

  // 显示插入指示线
  const showInsertIndicator = (
    targetElement: HTMLElement,
    insertBefore: boolean
  ) => {
    if (!indicator) {
      indicator = createIndicator();
      list.appendChild(indicator);
    }

    const rect = targetElement.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();

    // 设置指示线样式
    indicator.style.width = `${rect.width}px`;
    indicator.style.height = "2px";
    indicator.style.backgroundColor = "#4caf50";
    indicator.style.borderRadius = "1px";
    indicator.style.boxShadow = "0 0 3px rgba(76, 175, 80, 0.8)";

    // 根据插入位置设置top值
    if (insertBefore) {
      // 在元素上方显示指示线
      indicator.style.top = `${rect.top - listRect.top}px`;
    } else {
      // 在元素下方显示指示线（考虑gap）
      indicator.style.top = `${rect.bottom - listRect.top}px`;
    }

    indicator.style.left = `${rect.left - listRect.left}px`;
    indicator.style.opacity = "1";

    // 保存最后的目标元素和插入位置
    lastTargetElement = targetElement;
    lastInsertPosition = insertBefore ? "before" : "after";
  };

  // 隐藏指示线
  const hideIndicator = () => {
    if (indicator) {
      indicator.style.opacity = "0";
    }
    lastTargetElement = null;
    lastInsertPosition = null;
  };

  // 移除指示线元素
  const removeIndicator = () => {
    if (indicator && indicator.parentNode) {
      indicator.parentNode.removeChild(indicator);
      indicator = null;
    }
  };

  list.ondragstart = (e) => {
    e.dataTransfer!.effectAllowed = "move";
    sourceNode = e.target as HTMLElement;

    // 初始化Flip实例并记录初始位置
    flip = new Flip({
      el: ".flip-list",
    });
    setTimeout(() => {
      sourceNode!.classList.add("moving");
    }, 0);
    
    e.dataTransfer?.setDragImage(dragImage, 10, 10);

  };

  list.ondragenter = (e) => {
    e.preventDefault();

    if (!sourceNode) return;
    if (e.target === list || e.target === sourceNode) return;

    const targetElement = e.target as HTMLElement;

    // 只处理.flip-item元素
    if (!targetElement.classList.contains("flip-item")) return;

    // 获取鼠标在目标元素中的相对位置
    const rect = targetElement.getBoundingClientRect();
    const mouseY = e.clientY;

    // 判断鼠标在元素的上半部分还是下半部分
    const elementCenterY = rect.top + rect.height / 2;
    const insertBefore = mouseY < elementCenterY; // 鼠标在上半部分则插入到目标元素之前

    showInsertIndicator(targetElement, insertBefore);
  };

  list.ondragover = (e) => {
    e.preventDefault();

    if (!sourceNode) return;

    // 实时更新指示线位置（当鼠标在同一个元素上移动时）
    if (lastTargetElement && e.target === lastTargetElement) {
      const rect = lastTargetElement.getBoundingClientRect();
      const mouseY = e.clientY;
      const elementCenterY = rect.top + rect.height / 2;
      const insertBefore = mouseY < elementCenterY;

      // 如果插入位置发生变化，更新指示线
      const newPosition = insertBefore ? "before" : "after";
      if (newPosition !== lastInsertPosition) {
        showInsertIndicator(lastTargetElement, insertBefore);
      }
    }
  };

  list.ondragleave = (e) => {
    // 只有当鼠标离开列表容器时才隐藏指示线
    if (e.target === list && !list.contains(e.relatedTarget as Node)) {
      hideIndicator();
    }
  };

  list.ondrop = async (e) => {
    e.preventDefault();

    if (!sourceNode || !lastTargetElement || !lastInsertPosition) {
      hideIndicator();
      setTimeout(removeIndicator, 150);
      return;
    }

    try {
      // 执行实际的DOM操作
      if (lastInsertPosition === "before") {
        list.insertBefore(sourceNode, lastTargetElement);
      } else {
        const nextSibling = lastTargetElement.nextElementSibling;
        if (nextSibling) {
          list.insertBefore(sourceNode, nextSibling);
        } else {
          list.appendChild(sourceNode);
        }
      }

      // 执行FLIP动画
      await flip.play();
    } catch (error) {
      console.error("Drop failed:", error);
    } finally {
      // 隐藏并移除指示线
      hideIndicator();
      setTimeout(removeIndicator, 150);

      if (sourceNode) {
        sourceNode.classList.remove("moving");
      }
      sourceNode = null;
      lastTargetElement = null;
      lastInsertPosition = null;
    }
  };

  list.ondragend = (e) => {
    hideIndicator();
    setTimeout(removeIndicator, 150);

    if (sourceNode) {
      sourceNode.classList.remove("moving");
    }
    sourceNode = null;
    lastTargetElement = null;
    lastInsertPosition = null;
  };
};
