export default function DesktopHeroOverride(){return <style>{`
@media(min-width:761px){
 .exactHero{position:relative!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:1024/1445!important;overflow:hidden!important;background:#ede7dd url('/assets/home-hero-no-island.jpeg') center top/100% 100% no-repeat!important}
 .exactHero>img{display:none!important}
 .exactHero .heroImageNav{display:none!important}
 .exactHero .siteAuth{position:absolute!important;top:8px!important;left:10px!important;z-index:9!important}
}
`}</style>}
