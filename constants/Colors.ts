export const colors = {
  primary: '#5a8f69',
  primaryLight: '#C8E6C9',
  primaryDark: '#4a7a59',
  secondary: '#AED6F1',
  background: '#F5F0EB',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#6B7280',
  lightGray: '#E5E7EB',
  dark: '#333333',
  success: '#28A745',
  danger: '#DC3545',
  warning: '#FFC107',
  info: '#17A2B8',
  happy: '#C8E6C9',
  sad: '#AED6F1',
  angry: '#FFD5CE',
  neutral: '#F5E5C8',
  excited: '#E8C8F0',
  error:'red',
} as const;

export type Colors = typeof colors;