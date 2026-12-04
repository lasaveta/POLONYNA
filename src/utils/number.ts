/** Номер картки за її місцем у списку: 01, 02, 03… */
export const toNumber = (index: number) => String(index + 1).padStart(2, '0');
