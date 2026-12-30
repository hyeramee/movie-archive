import { z } from 'zod';

// 목록이 확인한 상영 정보만 받는다. 개봉일로 상영 여부를 추론하지 않는다.
export const movieCardSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(1),
  posterUrl: z.union([z.httpUrl(), z.string().regex(/^\/(?!\/)[^\s\\]+$/)]).nullish(),
  rating: z.string().trim().min(1).nullish(),
  screening: z
    .discriminatedUnion('status', [
      z.object({ status: z.literal('nowShowing') }),
      z.object({
        status: z.literal('upcoming'),
        date: z.iso.date(),
        release: z.enum(['first', 'rerelease']),
      }),
    ])
    .nullish(),
});

export type MovieCardData = z.infer<typeof movieCardSchema>;
