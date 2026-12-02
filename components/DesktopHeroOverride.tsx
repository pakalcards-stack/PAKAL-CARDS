export default function DesktopHeroOverride(){
 return <style>{`
 @media (min-width:761px){
  /* Keep the ORIGINAL hero image; crop only its embedded top navigation. */
  .exactHero{
   background-image:none!important;
   aspect-ratio:1024 / 1451!important;
   width:100%!important;
   height:auto!important;
   min-height:0!important;
   max-height:none!important;
   overflow:hidden!important;
   position:relative!important;
  }
  .exactHero>img{
   visibility:visible!important;
   display:block!important;
   width:100%!important;
   height:100%!important;
   object-fit:cover!important;
   object-position:center bottom!important;
  }
  .exactHero .heroImageNav{display:none!important}
  .exactHero .siteAuth{top:8px!important;left:10px!important;z-index:9!important}
 }
 `}</style>;
}
