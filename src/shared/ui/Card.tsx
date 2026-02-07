import clsx from 'clsx'

interface CardProps extends React.ComponentProps<'div'> {
  size?: 'sm' | 'md'
  className?: string
}

export const Card = ({ className, size = 'md', ...props }: CardProps) => {
  return (
    <div
      className={clsx(
        'border border-slate-100 bg-white/80 shadow-sm backdrop-blur-md transition-all hover:shadow-md',
        size === 'md' && 'rounded-[2.5rem] p-8',
        size === 'sm' && 'rounded-3xl p-5',
        className
      )}
      {...props}
    />
  )
}
