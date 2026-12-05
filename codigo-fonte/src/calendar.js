const dayInMilliseconds = 86400000;

export function getHolidayTiming(now = new Date(), seasonYear = 2026) {
  // Compare local calendar dates, not elapsed hours or the visitor's timezone.
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const today = Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day));
  const christmasDays = Math.round((Date.UTC(seasonYear, 11, 25) - today) / dayInMilliseconds);
  // The celebration is on December 31, so December 5 is 26 days before it.
  const newYearDays = Math.round((Date.UTC(seasonYear, 11, 31) - today) / dayInMilliseconds);

  // After the seasonal window, the bar is removed entirely.
  if (newYearDays < 0) return null;

  const remaining = (days, occasion) => {
    if (days === 0) return `Hoje é ${occasion}.`;
    return `${days === 1 ? 'Falta' : 'Faltam'} ${days} ${days === 1 ? 'dia' : 'dias'} para ${occasion}.`;
  };

  // One short automatic phrase: Christmas first, then the New Year countdown.
  if (christmasDays >= 0) {
    return { topLine: remaining(christmasDays, 'o Natal') };
  }
  return { topLine: remaining(newYearDays, 'a virada do ano') };
}
