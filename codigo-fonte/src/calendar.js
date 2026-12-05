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

  if (newYearDays < 0) return null;

  const remaining = (days, occasion) => {
    if (days === 0) return `Hoje é ${occasion}`;
    return `${days === 1 ? 'Falta' : 'Faltam'} ${days} ${days === 1 ? 'dia' : 'dias'} para ${occasion}`;
  };

  if (christmasDays >= 0) {
    return {
      christmasDays,
      newYearDays,
      topLine: `${remaining(christmasDays, 'o Natal')}. Já escolheu o seu prato?`,
      preparationLine: christmasDays > 0
        ? 'O Natal é dia 25. Ainda dá tempo de testar sua receita antes da ceia.'
        : 'Hoje é Natal. Escolha uma receita que combine com a sua ceia.',
      offerLine: `${remaining(christmasDays, 'o Natal')}. ${remaining(newYearDays, 'a virada do ano')}.`,
    };
  }

  return {
    christmasDays,
    newYearDays,
    topLine: `${remaining(newYearDays, 'a virada do ano')}. Escolha o prato que você vai levar.`,
    preparationLine: newYearDays > 0
      ? 'A virada é dia 31. Escolha sua receita e organize o preparo antes da comemoração.'
      : 'Hoje é a virada. Escolha uma receita que combine com a sua comemoração.',
    offerLine: `${remaining(newYearDays, 'a virada do ano')}.`,
  };
}
