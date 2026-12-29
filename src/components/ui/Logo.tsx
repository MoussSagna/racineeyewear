import racineLogo from '../../assets/images/logo/logo-site.webp'
import { cn } from '../../lib/utils'

type LogoProps = {
  alt?: string
  className?: string
}

/**
 * Logo officiel RACINE : `logo.png` recadré sur le tracé visible, sans ses
 * larges marges transparentes, et compressé sans perte.
 */
export function Logo({ alt = 'RACINE', className }: LogoProps) {
  return (
    <span className={cn('logo', className)}>
      <img alt={alt} decoding="async" src={racineLogo} />
    </span>
  )
}
