import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  icon?: boolean
}

export function ExternalLink({ children, className = '', icon = true, ...props }: Props) {
  return (
    <a className={className} target="_blank" rel="noopener noreferrer" {...props}>
      <span>{children}</span>
      {icon && <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />}
    </a>
  )
}
