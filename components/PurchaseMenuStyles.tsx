export default function PurchaseMenuStyles(){return <style>{`
@media(min-width:761px){
 .exactHero .purchaseMenu{position:absolute;z-index:12;top:0;right:58.5%;width:11%;height:5.9%;display:flex;align-items:center;justify-content:center;pointer-events:auto;font-family:Arial,'Noto Sans Hebrew',sans-serif}
 .exactHero .purchaseMenu>button{width:100%;height:100%;border:0;border-inline:1px solid #6f624a55;background:#f2eadccf;color:#243c23;font-size:clamp(13px,1.65vw,24px);font-weight:800;cursor:pointer;white-space:nowrap}
 .exactHero .purchaseMenu>button:hover,.exactHero .purchaseMenu>button:focus-visible{background:#e7d9be;outline:2px solid #27543c;outline-offset:-2px}
 .exactHero .purchaseSubmenu{position:absolute;top:100%;right:0;min-width:180px;width:max-content;background:#f8efdd;border:2px solid #96774b;border-radius:0 0 12px 12px;box-shadow:0 10px 22px #281c1255;overflow:hidden}
 .exactHero .purchaseSubmenu[hidden]{display:none}
 .exactHero .purchaseSubmenu a{display:block;padding:14px 19px;min-height:44px;color:#243c23;font-weight:800;font-size:16px;text-align:right}
 .exactHero .purchaseSubmenu a:hover,.exactHero .purchaseSubmenu a:focus-visible{background:#dfc99e;outline:2px solid #28543d;outline-offset:-2px}
}
@media(max-width:760px){.exactHero .purchaseMenu{display:none!important}}
`}</style>}
