// Utility helper functions

/**
 * Format runtime in minutes to hours and minutes
 * @param minutes - Runtime in minutes
 * @returns Formatted string like "2h 30m"
 */
export const formatRuntime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

/**
 * Format currency amount
 * @param amount - Amount to format
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Format date to year only
 * @param dateString - Date string
 * @returns Year as string
 */
export const formatYear = (dateString: string): string => {
  return new Date(dateString).getFullYear().toString();
};

/**
 * Format date to readable format
 * @param dateString - Date string
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Debounce function to limit function calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Generate a random seat map for demo purposes
 * @param rows - Number of rows
 * @param seatsPerRow - Number of seats per row
 * @returns Generated seat map data
 */
export const generateSeatMap = (rows: number = 10, seatsPerRow: number = 12) => {
  const rowLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const seatRows = [];
  
  for (let i = 0; i < rows; i++) {
    const row = [];
    for (let j = 1; j <= seatsPerRow; j++) {
      const seatId = `${rowLetters[i]}${j}`;
      let type: 'regular' | 'vip' | 'unavailable' = 'regular';
      let price = 12.99;
      
      if (i < 2) {
        type = 'vip';
        price = 19.99;
      } else if (i >= 8) {
        type = 'regular';
        price = 9.99;
      }
      
      // Randomly make some seats unavailable
      if (Math.random() < 0.15) {
        type = 'unavailable';
        price = 0;
      }
      
      row.push({
        id: seatId,
        row: rowLetters[i],
        number: j,
        type,
        isSelected: false,
        price,
      });
    }
    seatRows.push(row);
  }
  
  return seatRows;
};
