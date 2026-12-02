export const SignMode = {
  IMAGE: 'image',
  LIVE: 'live',
} as const

export type SignMode = (typeof SignMode)[keyof typeof SignMode]
