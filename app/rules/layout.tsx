import type {ReactNode} from 'react';
import RulesLogoFix from '@/components/RulesLogoFix';
export default function RulesLayout({children}:{children:ReactNode}){return <div className="rulesScopedHeader"><RulesLogoFix/>{children}</div>}
