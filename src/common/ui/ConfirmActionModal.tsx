'use client';

import { useState } from 'react';

import { Modal } from '@/common/ui/Modal';
import { Button } from '@/common/ui/Button';

interface ConfirmActionModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (comment?: string) => void;
  title: string;
  description: string;
  confirmLabel: string;
  confirmVariant?: 'primary' | 'danger';
  commentPlaceholder?: string;
  loading?: boolean;
}

export function ConfirmActionModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  confirmVariant = 'danger',
  commentPlaceholder = 'Add a reason (optional)...',
  loading,
}: ConfirmActionModalProps) {
  const [comment, setComment] = useState('');

  const handleClose = () => {
    setComment('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(comment || undefined);
  };

  return (
    <Modal open={open} onClose={handleClose} title={title} className="max-w-md">
      <form onSubmit={handleSubmit}>
        <p className="text-sm text-gray-500 mb-4">{description}</p>
        <label htmlFor="confirm-comment" className="sr-only">
          Comment
        </label>
        <textarea
          id="confirm-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={commentPlaceholder}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 mb-4"
          rows={3}
        />
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={handleClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant={confirmVariant} loading={loading} className="flex-1">
            {confirmLabel}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
