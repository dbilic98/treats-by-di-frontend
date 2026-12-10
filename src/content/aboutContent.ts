export type AboutStatus = 'approved' | 'pending';

export type AboutContent = {
  status: AboutStatus;
  heading: string;
  paragraphs: string[];
  values: string[];
};

/**
 * Owner-approved About content. Export `null` until the owner supplies approved
 * Croatian text: the page then renders a clearly marked pending state instead
 * of invented history, values or claims.
 */
export const aboutContent: AboutContent | null = null;
