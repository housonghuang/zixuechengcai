import { mindmapsS2 } from './mindmapsS2'
import { mindmapsS3 } from './mindmapsS3'

export const mindmaps: Record<string, string> = { ...mindmapsS2, ...mindmapsS3 }
