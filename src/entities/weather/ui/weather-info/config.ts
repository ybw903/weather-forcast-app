export const WEATHER_INFO_SIZE = {
  sm: {
    container: 'my-3',
    tempText: 'text-4xl',
    iconText: 'text-3xl',
    rangeText: 'text-[13px]',
    rangeGap: 'gap-3',

    skeleton: {
      temp: 'h-10 w-24',
      icon: 'h-9 w-9',
      range: 'h-4 w-28'
    }
  },
  md: {
    container: 'my-10',
    tempText: 'text-7xl',
    iconText: 'text-6xl drop-shadow-lg filter',
    rangeText: 'text-sm',
    rangeGap: 'gap-4',

    skeleton: {
      temp: 'h-20 w-44',
      icon: 'h-16 w-16',
      range: 'h-5 w-32'
    }
  }
} as const
