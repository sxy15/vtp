import {Flip} from './flip'

let flipping: Flip

export const draggable = () => {
  const list = document.querySelector(".flip-list") as HTMLElement;

  let sourceNode: HTMLElement | null = null;

  list.ondragstart = (e) => {
    e.dataTransfer!.effectAllowed = "move";
    sourceNode = e.target as HTMLElement;
    setTimeout(() => {
      sourceNode!.classList.add("moving");
    }, 0);
    flipping = new Flip({
        el: '.flip-list',
    })
  };

  list.ondragenter = (e) => {
    e.preventDefault();
    if(e.target === list || e.target === sourceNode) return;

    const children = [...list.children] as HTMLElement[];
    const targetNode = e.target as HTMLElement;
    const targetIndex = children.indexOf(targetNode);
    const sourceIndex = children.indexOf(sourceNode!);

    
    if(targetIndex < sourceIndex) {
      list.insertBefore(sourceNode!, targetNode);
    } else {
      list.insertBefore(sourceNode!, targetNode.nextSibling);
    }
    flipping.play()
  };

  list.ondragover = (e) => {
    e.preventDefault();
  };

  list.ondragend = (e) => {
    sourceNode!.classList.remove("moving");
  };
};
