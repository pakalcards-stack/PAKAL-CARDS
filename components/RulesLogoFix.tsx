export default function RulesLogoFix(){return <style>{`
/* Scoped only to rules page: prevent global .logo img / .header img from enlarging the logo. */
.rulesScopedHeader .header .logo {position:relative!important;display:block!important;width:112px!important;height:56px!important;max-width:112px!important;min-width:112px!important;flex:0 0 112px!important;overflow:hidden!important}
.rulesScopedHeader .header .logo img {position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;transform:none!important}
.rulesScopedHeader .header {z-index:50!important}
`}</style>}
