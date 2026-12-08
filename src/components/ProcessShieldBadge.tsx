import IconeOca from '@/components/IconeOca';

interface Props {
  size?: number;
  className?: string;
}

/** Selo do pilar "Gestão e processos" no brand book v2: a tenda. */
const ProcessShieldBadge = ({ size = 64, className = '' }: Props) => <IconeOca nome="tenda" size={size} className={className} />;

export default ProcessShieldBadge;
