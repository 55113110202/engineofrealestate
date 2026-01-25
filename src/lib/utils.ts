import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format number in Indian numbering system (K, lakh, crore)
 * @param num - The number to format
 * @returns Formatted string (e.g., "50K", "5 lakh", "1 crore")
 */
export function formatIndianNumber(num: number): string {
  if (num < 1000) {
    return num.toString()
  } else if (num < 100000) {
    // Thousands: 50K, 99K
    const thousands = num / 1000
    return thousands % 1 === 0 ? `${thousands}K` : `${thousands.toFixed(1)}K`
  } else if (num < 10000000) {
    // Lakhs: 5 lakh, 50 lakh
    const lakhs = num / 100000
    return lakhs % 1 === 0 ? `${lakhs} lakh` : `${lakhs.toFixed(1)} lakh`
  } else {
    // Crores: 1 crore, 10 crore
    const crores = num / 10000000
    return crores % 1 === 0 ? `${crores} crore` : `${crores.toFixed(1)} crore`
  }
}

/**
 * Format number with full value in Indian numbering system (with commas)
 * @param num - The number to format
 * @returns Formatted string (e.g., "₹1,30,00,000", "₹43,000")
 */
export function formatIndianNumberFull(num: number): string {
  return num.toLocaleString('en-IN')
}

/**
 * Convert number to words in Indian format
 * @param num - The number to convert
 * @returns String representation in words (e.g., "Rupees Seventy-Five Thousand Only")
 */
export function numberToWords(num: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

  function convertHundreds(n: number): string {
    if (n === 0) return ''
    let result = ''
    
    const hundred = Math.floor(n / 100)
    const remainder = n % 100
    
    if (hundred > 0) {
      result += ones[hundred] + ' Hundred'
      if (remainder > 0) result += ' '
    }
    
    if (remainder >= 10 && remainder < 20) {
      result += teens[remainder - 10]
    } else {
      const ten = Math.floor(remainder / 10)
      const one = remainder % 10
      if (ten > 0) {
        result += tens[ten]
        if (one > 0) result += '-' + ones[one]
      } else if (one > 0) {
        result += ones[one]
      }
    }
    
    return result
  }

  if (num === 0) return 'Rupees Zero Only'
  
  const crore = Math.floor(num / 10000000)
  const lakh = Math.floor((num % 10000000) / 100000)
  const thousand = Math.floor((num % 100000) / 1000)
  const hundred = num % 1000

  let words = 'Rupees '
  
  if (crore > 0) {
    words += convertHundreds(crore).trim() + ' Crore '
  }
  
  if (lakh > 0) {
    words += convertHundreds(lakh).trim() + ' Lakh '
  }
  
  if (thousand > 0) {
    words += convertHundreds(thousand).trim() + ' Thousand '
  }
  
  if (hundred > 0) {
    words += convertHundreds(hundred).trim() + ' '
  }
  
  words = words.trim() + ' Only'
  
  // Capitalize first letter
  return words.charAt(0).toUpperCase() + words.slice(1)
}
