/** @typedef {{ name: string, descriptor: string, tagline: string, founder: string, calendarUrl: string, organizationLinkedInUrl: string | null, mode: 'active' | 'archive', archiveAt: string }} SeriesConfig */

/** @type {SeriesConfig} */
export const series = {
  name: 'Applied AI in Practice',
  descriptor: 'Independent, founder-led experiential AI education series.',
  tagline: 'Bridging AI education and industry practice.',
  founder: 'Ajanee Igharo',
  calendarUrl: 'https://lu.ma/applied-ai-in-practice',
  organizationLinkedInUrl: 'https://www.linkedin.com/company/applied-ai-in-practice/',
  mode: 'active',
  // June 1 at midnight in Boston/New York (daylight saving time).
  archiveAt: '2027-06-01T00:00:00-04:00',
};

/** Request-time state; setting mode to archive permits an earlier conclusion.
 * @param {number} [now]
 * @param {SeriesConfig} [config]
 */
export function getSeriesState(now = Date.now(), config = series) {
  const isArchive = config.mode === 'archive' || now >= Date.parse(config.archiveAt);
  return { isArchive, mode: isArchive ? 'archive' : 'active' };
}
