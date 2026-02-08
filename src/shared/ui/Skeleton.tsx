import clsx from 'clsx'

export const Skeleton = ({ className, ...props }: React.ComponentProps<'div'>) => {
  return <div className={clsx('animate-pulse rounded-lg bg-slate-200', className)} {...props} />
}
