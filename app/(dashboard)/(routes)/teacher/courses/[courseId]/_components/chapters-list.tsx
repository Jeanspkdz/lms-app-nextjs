"use client";

import { Chapter } from "@prisma/client";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  DndContext,
  DragEndEvent,
  DragMoveEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useId, useMemo, useState } from "react";
import { ChaptersItem } from "./chapters-item";
import { createPortal } from "react-dom";

interface ChapterListProps {
  items: Chapter[];
  onReorder: (reorderedData: { id: string; position: number }[]) => void;
  onEdit: (id: string) => void;
}

export const ChaptersList = ({
  items,
  onEdit,
  onReorder,
}: ChapterListProps) => {

  const id = useId()
  const [chapters, setChapters] = useState(items);
  //Update when recieve new items prop
  // if(chapters !== items){
  //   setChapters(items)
  // }

  const [activeItem, setActiveItem] = useState<Chapter | null>(null);

  const usersId = useMemo(
    () => chapters.map((chapter) => chapter.id),
    [chapters]
  );

  const handleDragEnd = async (e: DragEndEvent) => {
    setActiveItem(null);

    const { over, active } = e;

    if (!over) return;
    if (active.id === over.id) return;

    //Find index of both active and over chapters
    const activeIndex = chapters.findIndex(
      (chapter) => chapter.id === active.id
    );

    const overIndex = chapters.findIndex((chapter) => chapter.id === over.id);

    //Swap in the DOM
    const reorderedChapters = arrayMove(chapters, activeIndex, overIndex);
    
    //Call to API
      onReorder(
        reorderedChapters.map((chapter, index) => ({
          id: chapter.id,
          position: index + 1,
        }))
      );
      setChapters(reorderedChapters);
  };

  const handleDragStart = (e: DragStartEvent) => {
    const { active } = e;

    setActiveItem(active.data.current?.chapter);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      sensors={sensors}
      id={id} // Match id server and client side
    >
      <SortableContext items={usersId} strategy={verticalListSortingStrategy}>
        <div className="space-y-4">
          {chapters.map((chapter) => (
            <ChaptersItem key={chapter.id} chapter={chapter} onEdit={onEdit} />
          ))}
        </div>
      </SortableContext>

      {activeItem && createPortal(
        <DragOverlay>
          {activeItem && <ChaptersItem chapter={activeItem} onEdit={onEdit} />}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
};
