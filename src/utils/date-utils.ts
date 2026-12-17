export function formatDateToYYYYMMDD(date: Date): string {
	return new Date(date.getTime() + 8 * 3600000).toISOString().substring(0, 10);
}
