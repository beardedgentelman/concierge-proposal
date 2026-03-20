'use client';

import { useState } from 'react';
import { useForm, useWatch, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/common/ui/Button';
import { Input } from '@/common/ui/Input';
import { Select } from '@/common/ui/Select';
import { Textarea } from '@/common/ui/Textarea';
import { Card } from '@/common/ui/Card';
import {
  ProposalItemCreateSchema,
  ProposalItemCreate,
  PROPOSAL_CATEGORIES,
  CATEGORY_CONFIG,
} from '@/core/proposals/types/proposal';
import { useItineraryBuilderStore } from '@/core/proposals/hooks/useItineraryBuilderStore';

export function ProposalItemForm() {
  const addItem = useItineraryBuilderStore((s) => s.addItem);
  const checkIn = useItineraryBuilderStore((s) => s.checkIn);
  const checkOut = useItineraryBuilderStore((s) => s.checkOut);
  const [priceDisplay, setPriceDisplay] = useState('');

  const minDate = checkIn ? checkIn.split('T')[0] : undefined;
  const maxDate = checkOut ? checkOut.split('T')[0] : undefined;

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    setError,
    formState: { errors },
  } = useForm<ProposalItemCreate>({
    resolver: zodResolver(ProposalItemCreateSchema),
    defaultValues: {
      category: 'Dining',
      subcategory: '',
      title: '',
      description: '',
      date: '',
      time: '',
      estimatedPrice: 0,
    },
  });

  const selectedCategory = useWatch({ control, name: 'category' });
  const subcategories = CATEGORY_CONFIG[selectedCategory]?.subcategories ?? [];

  const onSubmit = (data: ProposalItemCreate) => {
    if (minDate && data.date < minDate) {
      setError('date', { message: `Date must be on or after ${minDate}` });
      return;
    }
    if (maxDate && data.date > maxDate) {
      setError('date', { message: `Date must be on or before ${maxDate}` });
      return;
    }
    addItem({ ...data, id: crypto.randomUUID() });
    reset();
    setPriceDisplay('');
  };

  const categoryOptions = PROPOSAL_CATEGORIES.map((cat) => ({
    value: cat,
    label: cat,
  }));

  const subcategoryOptions = subcategories.map((sub) => ({
    value: sub,
    label: sub,
  }));

  return (
    <Card>
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Add Itinerary Item</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Select
          id="category"
          label="Category"
          options={categoryOptions}
          error={errors.category?.message}
          {...register('category', {
            onChange: () => setValue('subcategory', ''),
          })}
        />
        <Select
          id="subcategory"
          label="Subcategory"
          options={subcategoryOptions}
          placeholder="Select a subcategory"
          error={errors.subcategory?.message}
          {...register('subcategory')}
        />
        <Input
          id="title"
          label="Title"
          placeholder="e.g., Private Chef Dinner at the Villa"
          error={errors.title?.message}
          {...register('title')}
        />
        <Textarea
          id="description"
          label="Description"
          placeholder="Describe the experience..."
          error={errors.description?.message}
          {...register('description')}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            id="date"
            label="Date"
            type="date"
            min={minDate}
            max={maxDate}
            error={errors.date?.message}
            {...register('date')}
          />
          <Input
            id="time"
            label="Time"
            type="time"
            error={errors.time?.message}
            {...register('time')}
          />
        </div>
        <Controller
          control={control}
          name="estimatedPrice"
          render={({ field }) => (
            <Input
              id="estimatedPrice"
              label="Estimated Price ($)"
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              error={errors.estimatedPrice?.message}
              value={priceDisplay}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  setPriceDisplay('');
                  field.onChange(0);
                  return;
                }
                if (/^\d*\.?\d{0,2}$/.test(raw)) {
                  setPriceDisplay(raw);
                  const num = parseFloat(raw);
                  field.onChange(isNaN(num) ? 0 : num);
                }
              }}
              onBlur={() => {
                field.onBlur();
                if (priceDisplay && !isNaN(field.value) && field.value > 0) {
                  setPriceDisplay(field.value.toFixed(2));
                }
              }}
            />
          )}
        />
        <Button type="submit" className="w-full">
          Add Item
        </Button>
      </form>
    </Card>
  );
}
