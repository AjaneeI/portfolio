/**
 * @typedef {{ ends: string, starts?: string, registrationStatus: 'open' | 'waitlist' }} WorkshopStateInput
 */

/** @param {WorkshopStateInput} workshop @param {number} [now] */
export function getWorkshopState(workshop, now = Date.now()) {
  const isPast = now >= Date.parse(workshop.ends);
  return {
    isPast,
    actionLabel: isPast ? 'View event' : workshop.registrationStatus === 'waitlist' ? 'Join waitlist' : 'Register',
    availability: isPast ? undefined : workshop.registrationStatus === 'waitlist' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
  };
}

/** @template {WorkshopStateInput} T @param {readonly T[]} workshops @param {number} [now] */
export function partitionWorkshops(workshops, now = Date.now()) {
  const chronological = [...workshops].sort((a, b) => Date.parse(a.starts ?? a.ends) - Date.parse(b.starts ?? b.ends));
  return {
    upcoming: chronological.filter(workshop => !getWorkshopState(workshop, now).isPast),
    past: chronological.filter(workshop => getWorkshopState(workshop, now).isPast).reverse(),
  };
}

