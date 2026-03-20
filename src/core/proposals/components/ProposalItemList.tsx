'use client';

import { GripVertical, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import Image from 'next/image';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Badge } from '@/common/ui/Badge';
import { formatPrice } from '@/util/format-price';
import { useItineraryBuilderStore } from '@/core/proposals/hooks/useItineraryBuilderStore';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_IMAGES,
  ProposalItemDraft,
} from '@/core/proposals/types/proposal';

function SortableItem({
  item,
  onRemove,
}: {
  item: ProposalItemDraft;
  onRemove: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const config = CATEGORY_CONFIG[item.category];
  const image = SUBCATEGORY_IMAGES[item.subcategory];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm ${isDragging ? 'opacity-50 shadow-lg ring-2 ring-orange-300' : ''}`}
    >
      <button
        className="mt-1 cursor-grab rounded p-1.5 text-gray-300 hover:text-gray-500 active:cursor-grabbing touch-manipulation"
        aria-label={`Drag to reorder ${item.title}`}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-5 w-5 sm:h-4 sm:w-4" />
      </button>
      {image && (
        <div className="relative w-16 h-12 sm:w-20 sm:h-16 rounded-lg overflow-hidden shrink-0">
          <Image
            src={image}
            alt={item.subcategory}
            fill
            sizes="80px"
            className="object-cover w-full h-auto"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <span className="font-medium text-gray-900 text-sm truncate">{item.title}</span>
          <Badge className={config.color}>{item.category}</Badge>
          {item.subcategory && (
            <span className="hidden sm:inline text-xs text-gray-400">{item.subcategory}</span>
          )}
        </div>
        {item.description && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
        )}
        {item.date && (
          <p className="text-xs text-gray-400 mt-1">
            <time dateTime={item.date}>{format(new Date(item.date), 'MMM d, yyyy')}</time>
            {item.time && <> at <time>{item.time}</time></>}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <span className="text-sm font-semibold text-gray-900">
          ${formatPrice(item.estimatedPrice)}
        </span>
        <button
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.title}`}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 touch-manipulation"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ProposalItemList() {
  const items = useItineraryBuilderStore((s) => s.items);
  const removeItem = useItineraryBuilderStore((s) => s.removeItem);
  const reorderItems = useItineraryBuilderStore((s) => s.reorderItems);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  if (!items.length) {
    return (
      <div className="rounded-xl border-2 border-dashed border-gray-200 p-8 text-center">
        <p className="text-sm text-gray-400">
          No items added yet. Use the form to add itinerary items.
        </p>
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + item.estimatedPrice, 0);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderItems(active.id as string, over.id as string);
    }
  };

  return (
    <div className="space-y-3">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <SortableItem key={item.id} item={item} onRemove={removeItem} />
          ))}
        </SortableContext>
      </DndContext>
      <div className="flex justify-end pt-2 border-t border-gray-100">
        <p className="text-lg font-bold text-gray-900">Total: ${formatPrice(total)}</p>
      </div>
    </div>
  );
}
