export default function DesktopHeroOverride(){return <style>{`
@media(min-width:761px){
 .exactHero{background:none!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1024/1451!important;overflow:hidden!important;position:relative!important}
 .exactHero>img{visibility:visible!important;display:block!important;position:absolute!important;top:auto!important;bottom:0!important;left:0!important;right:0!important;width:100%!important;height:auto!important;max-width:none!important;min-height:0!important;object-fit:fill!important;object-position:center!important;transform:none!important}
 .exactHero .heroImageNav{display:none!important}
 .exactHero .siteAuth{top:8px!important;left:10px!important;z-index:9!important}
}
`}</style>}
