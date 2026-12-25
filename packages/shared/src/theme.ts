export type CashTheme = {
  name: string;
  bg: string;
  bgElevated: string;
  ink: string;
  muted: string;
  line: string;
  primary: string;
  primaryText: string;
  accent: string;
  accentSoft: string;
  teal: string;
  danger: string;
  success: string;
  mapOverlay: string;
  shadow: string;
};

export const passengerTheme: CashTheme = {
  name: 'Cash',
  bg: '#F6F1E8',
  bgElevated: '#FFFCF7',
  ink: '#14262E',
  muted: '#5C6B72',
  line: '#E4D9C8',
  primary: '#122A3A',
  primaryText: '#F6F1E8',
  accent: '#C9842A',
  accentSoft: '#F3E2C4',
  teal: '#1F6F6A',
  danger: '#B42318',
  success: '#1F7A4D',
  mapOverlay: 'rgba(246,241,232,0.94)',
  shadow: 'rgba(20,38,46,0.12)',
};

export const driverTheme: CashTheme = {
  name: 'Cash Driver',
  bg: '#0F2420',
  bgElevated: '#17332E',
  ink: '#F4EFE4',
  muted: '#A8B8B2',
  line: '#2A4A43',
  primary: '#E8A838',
  primaryText: '#122A3A',
  accent: '#E8A838',
  accentSoft: '#3A4A28',
  teal: '#3DCFB6',
  danger: '#F97066',
  success: '#3DCFB6',
  mapOverlay: 'rgba(15,36,32,0.94)',
  shadow: 'rgba(0,0,0,0.35)',
};
