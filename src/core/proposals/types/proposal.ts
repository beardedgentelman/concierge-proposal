import { z } from 'zod';

export const PROPOSAL_CATEGORIES = [
  'Dining',
  'Activities',
  'Wellness',
  'Excursions',
  'Transport',
  'Experiences',
] as const;

export type ProposalCategory = (typeof PROPOSAL_CATEGORIES)[number];

export const PROPOSAL_STATUSES = ['draft', 'sent', 'approved', 'paid', 'rejected'] as const;

export type ProposalStatus = (typeof PROPOSAL_STATUSES)[number];

export const ProposalItemCreateSchema = z.object({
  category: z.enum(PROPOSAL_CATEGORIES),
  subcategory: z.string().min(1, 'Subcategory is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  estimatedPrice: z.number().gt(0, 'Price is required'),
});

export type ProposalItemCreate = z.infer<typeof ProposalItemCreateSchema>;

export const ProposalCreateSchema = z.object({
  memberId: z.string().min(1),
  title: z.string().min(1, 'Title is required'),
  notes: z.string().optional(),
  items: z.array(ProposalItemCreateSchema).min(1, 'At least one item is required'),
});

export type ProposalCreate = z.infer<typeof ProposalCreateSchema>;

export const ProposalUpdateStatusSchema = z.object({
  status: z.enum(['sent', 'approved', 'paid']),
});
export const ProposalRejectSchema = z.object({
  comment: z.string().optional(),
});
export const ProposalItemRemoveSchema = z.object({
  comment: z.string().optional(),
});
export interface ProposalItemDraft extends ProposalItemCreate {
  id: string;
}

/** A persisted proposal item returned from the API */
export interface ProposalItemData {
  id: string;
  category: string;
  subcategory: string;
  title: string;
  description: string | null;
  date: string | null;
  time: string | null;
  estimatedPrice: number;
}

/** Proposal item with member-action metadata (removal / comment) */
export interface ProposalItemWithFeedback extends ProposalItemData {
  removedByMember?: boolean;
  memberComment?: string | null;
}

export const SUBCATEGORY_IMAGES: Record<string, string> = {
  'Private chef dinner': '/images/subcategories/private-chef-dinner.png',
  'Restaurant reservation': '/images/subcategories/restaurant-reservation.png',
  'Wine pairing dinner': '/images/subcategories/wine-pairing-dinner.png',
  'Beachside BBQ': '/images/subcategories/beachside-bbq.png',
  'Surf lesson': '/images/subcategories/surf-lesson.png',
  'Snorkeling': '/images/subcategories/snorkeling.png',
  'ATV tour': '/images/subcategories/atv-tour.png',
  'Paddleboarding': '/images/subcategories/paddleboarding.png',
  'Deep sea fishing': '/images/subcategories/deep-sea-fishing.png',
  'Spa treatment': '/images/subcategories/spa-treatment.png',
  'Yoga session': '/images/subcategories/yoga-session.png',
  'Massage': '/images/subcategories/massage.png',
  'Meditation class': '/images/subcategories/meditation-class.png',
  'Sound healing': '/images/subcategories/sound-healing.png',
  'Whale watching': '/images/subcategories/whale-watching.png',
  'Sailing charter': '/images/subcategories/sailing-charter.png',
  'Cultural tour': '/images/subcategories/cultural-tour.png',
  'Island hopping': '/images/subcategories/island-hopping.png',
  'Jungle trek': '/images/subcategories/jungle-trek.png',
  'Airport transfer': '/images/subcategories/airport-transfer.png',
  'Private car': '/images/subcategories/private-car.png',
  'Helicopter': '/images/subcategories/helicopter.png',
  'Yacht charter': '/images/subcategories/yacht-charter.png',
  'Golf cart rental': '/images/subcategories/golf-cart-rental.png',
  'Sunset cocktails': '/images/subcategories/sunset-cocktails.png',
  'Bonfire on the beach': '/images/subcategories/bonfire-on-the-beach.png',
  'Tequila tasting': '/images/subcategories/tequila-tasting.png',
  'Cooking class': '/images/subcategories/cooking-class.png',
  'Stargazing': '/images/subcategories/stargazing.png',
};

export const CATEGORY_CONFIG: Record<
  ProposalCategory,
  { label: string; subcategories: string[]; color: string }
> = {
  Dining: {
    label: 'Dining',
    subcategories: ['Private chef dinner', 'Restaurant reservation', 'Wine pairing dinner', 'Beachside BBQ'],
    color: 'bg-orange-100 text-orange-800',
  },
  Activities: {
    label: 'Activities',
    subcategories: ['Surf lesson', 'Snorkeling', 'ATV tour', 'Paddleboarding', 'Deep sea fishing'],
    color: 'bg-blue-100 text-blue-800',
  },
  Wellness: {
    label: 'Wellness',
    subcategories: ['Spa treatment', 'Yoga session', 'Massage', 'Meditation class', 'Sound healing'],
    color: 'bg-green-100 text-green-800',
  },
  Excursions: {
    label: 'Excursions',
    subcategories: ['Whale watching', 'Sailing charter', 'Cultural tour', 'Island hopping', 'Jungle trek'],
    color: 'bg-purple-100 text-purple-800',
  },
  Transport: {
    label: 'Transport',
    subcategories: ['Airport transfer', 'Private car', 'Helicopter', 'Yacht charter', 'Golf cart rental'],
    color: 'bg-slate-100 text-slate-800',
  },
  Experiences: {
    label: 'Experiences',
    subcategories: ['Sunset cocktails', 'Bonfire on the beach', 'Tequila tasting', 'Cooking class', 'Stargazing'],
    color: 'bg-amber-100 text-amber-800',
  },
};
