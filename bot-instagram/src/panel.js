// Panel privado para programar publicaciones, con la apariencia de Instagram. Una sola página; la clave (PANEL_CLAVE)
// se guarda en el navegador. Va en String.raw: el código del navegador no usa comillas invertidas ni "${".
export const PANEL_HTML = String.raw`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<title>Publicaciones · Jumalancers</title>
<style>
:root{--bg:#fff;--bg2:#fafafa;--bg3:#efefef;--tx:#000;--tx2:#737373;--ln:#dbdbdb;--az:#0095f6;--rj:#ed4956;--vd:#58c322;--am:#f5a623;--sh:0 4px 24px rgba(0,0,0,.15)}
@media (prefers-color-scheme:dark){:root{--bg:#000;--bg2:#121212;--bg3:#262626;--tx:#f5f5f5;--tx2:#a8a8a8;--ln:#363636;--sh:0 4px 24px rgba(0,0,0,.6)}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;background:var(--bg);color:var(--tx);font:14px/18px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
input,textarea,select{font:inherit;color:var(--tx);background:var(--bg)}
a{color:inherit;text-decoration:none}
.btn{background:var(--az);color:#fff;border-radius:8px;padding:7px 16px;font-weight:600;display:inline-block}.btn:hover{filter:brightness(.95)}.btn:disabled{opacity:.4;cursor:default}
.btn2{background:var(--bg3);color:var(--tx);border-radius:8px;padding:7px 16px;font-weight:600;display:inline-block}.btn2:hover{filter:brightness(.95)}.btn2:disabled{opacity:.4;cursor:default}
.lnk{color:var(--az);font-weight:600}.lnk:disabled{opacity:.4}.rojo{color:var(--rj)}
.ico{width:24px;height:24px;display:block}
.top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--ln)}
.top .in{max-width:935px;margin:0 auto;height:60px;display:flex;align-items:center;justify-content:space-between;padding:0 16px}
.marca{font:700 22px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;letter-spacing:-.5px}.marca b{color:#28bd98}
.top .acc{display:flex;gap:20px;align-items:center}
main{max-width:935px;margin:0 auto;padding:30px 20px 80px}
.perfil{display:flex;gap:28px;align-items:center;padding:0 0 28px 20px;border-bottom:1px solid var(--ln)}
.ava{border-radius:50%;background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5);padding:3px;flex:none}
.ava i{display:grid;place-items:center;border-radius:50%;background:#0f2a24;color:#36d0a5;border:3px solid var(--bg);font:700 30px/1 -apple-system,sans-serif;font-style:normal;width:100%;height:100%}
.perfil .ava{width:96px;height:96px}
.ava img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid var(--bg);display:block}.yo .ava img{border-width:1.5px}
.bus{position:relative}.sugs{position:absolute;left:0;right:0;top:calc(100% + 4px);background:var(--bg);border:1px solid var(--ln);border-radius:10px;box-shadow:var(--sh);z-index:3;max-height:280px;overflow:auto;padding:6px 0}.sugs[hidden]{display:none}
.cta{display:flex;gap:12px;align-items:center;padding:8px 14px;width:100%;text-align:left}.cta:hover,.cta.on{background:var(--bg2)}
.fi{width:44px;height:44px;border-radius:50%;flex:none;object-fit:cover;background:var(--bg3);display:grid;place-items:center;font-weight:700;color:var(--tx2)}
.cta b{display:block;font-weight:600}.cta small{display:block;color:var(--tx2);font-size:13px;line-height:16px}.cta .pend{color:var(--tx2);font-size:13px;padding:4px 14px}
.ch .fi{width:20px;height:20px;font-size:10px;margin-left:-4px}
.perfil h1{font-size:20px;font-weight:400;margin:0 0 14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.cifras{display:flex;gap:32px;margin:0 0 10px}.cifras b{font-weight:600}
.perfil p{margin:0;color:var(--tx2)}
.tabs{display:flex;justify-content:center;gap:60px}
.tabs button{height:52px;display:flex;gap:6px;align-items:center;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--tx2);border-top:1px solid transparent;margin-top:-1px}
.tabs button.on{color:var(--tx);border-top-color:var(--tx)}
.tabs .ico{width:12px;height:12px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.cel{position:relative;aspect-ratio:3/4;background:var(--bg3);overflow:hidden;cursor:pointer}
.cel img,.cel video{width:100%;height:100%;object-fit:cover;display:block}
.cel .tipo{position:absolute;top:8px;right:8px;color:#fff;filter:drop-shadow(0 0 3px rgba(0,0,0,.5))}
.cel .tipo .ico{width:20px;height:20px}
.cel .pie{position:absolute;left:0;right:0;bottom:0;padding:22px 8px 7px;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;font-size:12px;font-weight:600;display:flex;justify-content:space-between;align-items:end;gap:4px}
.pts{display:flex;gap:3px}.pt{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:9px;font-weight:700;background:rgba(255,255,255,.25);color:#fff;flex:none}
.pt.publicado{background:var(--vd)}.pt.error{background:var(--rj)}.pt.aviso{background:var(--am);color:#000}.pt.contenedor{background:var(--az)}
.cel:hover::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.18)}
.vacio{text-align:center;padding:60px 20px;color:var(--tx2);grid-column:1/-1}.vacio h2{color:var(--tx);font-size:28px;font-weight:800;margin:14px 0 10px}
.vacio .circ{width:62px;height:62px;border:2px solid var(--tx);border-radius:50%;display:grid;place-items:center;margin:0 auto;color:var(--tx)}
.velo{position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:20px}
.velo[hidden]{display:none}
.cerrarX{position:fixed;top:14px;right:18px;color:#fff;z-index:21}
.caja{background:var(--bg);border-radius:12px;overflow:hidden;box-shadow:var(--sh);display:flex;flex-direction:column;max-height:calc(100vh - 40px);width:min(100%,900px)}
.cab{height:43px;border-bottom:1px solid var(--ln);display:flex;align-items:center;justify-content:space-between;padding:0 16px;flex:none}
.cab h3{margin:0;font-size:16px;font-weight:600;flex:1;text-align:center}.cab>div{min-width:80px;display:flex}.cab>div:last-child{justify-content:flex-end}
.cuerpo{display:flex;min-height:0;flex:1}
.lienzo{flex:1 1 auto;min-width:0;background:var(--bg2);display:flex;align-items:center;justify-content:center;position:relative;min-height:440px}
.lado{width:340px;flex:none;border-left:1px solid var(--ln);overflow:auto;display:flex;flex-direction:column}
.soltar{display:flex;flex-direction:column;align-items:center;gap:16px;padding:40px;text-align:center;width:100%;height:100%;justify-content:center}
.soltar p{font-size:20px;margin:0}.soltar.sobre{outline:2px dashed var(--az);outline-offset:-20px}
.vista{user-select:none;-webkit-user-select:none;position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:hidden}
.vista img,.vista video,.vista canvas{max-width:100%;max-height:62vh;display:block}.vista img{-webkit-user-drag:none;pointer-events:none}
.flecha{position:absolute;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;background:rgba(26,26,26,.8);color:#fff;display:grid;place-items:center}
.flecha .ico{width:16px;height:16px}.flecha.i{left:10px}.flecha.d{right:10px}
.puntos{position:absolute;bottom:14px;left:0;right:0;display:flex;justify-content:center;gap:4px}.puntos i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.5)}.puntos i.on{background:var(--az)}
.tira{display:flex;gap:8px;padding:12px;overflow-x:auto;border-top:1px solid var(--ln);background:var(--bg);align-items:center}
.mini{position:relative;flex:none;width:72px;height:90px;border-radius:4px;overflow:hidden;outline:2px solid transparent;outline-offset:-2px;cursor:pointer}
.mini.on{outline-color:var(--az)}.mini img{width:100%;height:100%;object-fit:cover}
.mini .q{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:rgba(26,26,26,.8);color:#fff;font-size:13px;display:grid;place-items:center}
.mini .n{position:absolute;left:4px;bottom:4px;background:rgba(26,26,26,.8);color:#fff;border-radius:10px;font-size:11px;padding:0 6px}
.port{display:flex;flex-direction:column;gap:16px;padding:16px}
.port h4{margin:0;font-size:16px;font-weight:600}.port p{margin:0;color:var(--tx2);font-size:13px}
.cuadros{position:relative;height:64px;border-radius:6px;overflow:hidden;display:flex;background:#000}
.cuadros>canvas{flex:1;min-width:0;height:100%;opacity:.55}
.marco{position:absolute;top:0;height:100%;border:3px solid #fff;border-radius:6px;box-shadow:0 0 0 1px rgba(0,0,0,.4);pointer-events:none;overflow:hidden;background:#000}
.marco canvas{width:100%;height:100%;display:block}
.cuadros input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:grab;margin:0}
.dos{display:flex;gap:14px;align-items:flex-end}
.dos figure{margin:0;text-align:center;color:var(--tx2);font-size:12px}
.eport{display:flex;gap:14px;align-items:flex-start}.ep{width:90px;aspect-ratio:9/16;border-radius:8px;overflow:hidden;background:var(--bg2);border:1px solid var(--ln);display:grid;place-items:center;flex:none;font-size:11px;color:var(--tx2);text-align:center}.ep img{width:100%;height:100%;object-fit:cover}.nota{font-size:12px;color:var(--tx2);margin:6px 0 0}
.ruiW{display:flex;flex-direction:column;align-items:center;gap:8px;max-width:100%}
.rui{position:relative;line-height:0;max-width:100%}
.ov{position:absolute;inset:0;container-type:size;pointer-events:none;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.25;text-shadow:0 0 3px rgba(0,0,0,.35);overflow:hidden}
.rui.sin .ov{display:none}
.ov .gr{position:absolute;left:0;right:0;bottom:0;height:40%;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.ov .gr2{position:absolute;left:0;right:0;top:0;height:14%;background:linear-gradient(rgba(0,0,0,.35),transparent)}
.ov .arr{position:absolute;top:4cqw;left:4.5cqw;right:4.5cqw;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:6.2cqw}
.ov svg{width:7.4cqw;height:7.4cqw;display:block;filter:drop-shadow(0 0 2px rgba(0,0,0,.35))}
.ov .der{position:absolute;right:3cqw;bottom:5cqw;display:flex;flex-direction:column;align-items:center;gap:4.6cqw;font-size:3.1cqw;font-weight:600;text-align:center}
.ov .der svg{margin:0 auto 1cqw}
.ov .aud{width:7.4cqw;height:7.4cqw;border-radius:1.6cqw;border:.5cqw solid #fff;overflow:hidden;background:#1f8f7a}
.ov .aud img{width:100%;height:100%;object-fit:cover}
.ov .izq{position:absolute;left:4cqw;right:17cqw;bottom:5cqw;font-size:3.6cqw}
.ov .yo2{display:flex;align-items:center;gap:2.4cqw;font-weight:700;margin-bottom:2.6cqw;white-space:nowrap;min-width:0}
.ov .yo2 img,.ov .yo2 i{width:8.2cqw;height:8.2cqw;border-radius:50%;object-fit:cover;background:#1f8f7a;flex:none}
.ov .nm{overflow:hidden;text-overflow:ellipsis}.ov .nm small{font-weight:400;font-size:1em}
.ov .seg{flex:none;border:.3cqw solid rgba(255,255,255,.85);border-radius:2cqw;padding:.7cqw 2.6cqw;font-size:3.3cqw}
.ov .cap2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ov .mus{margin-top:2.6cqw;font-size:3.2cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ov .play{display:none;position:absolute;left:50%;top:50%;width:16cqw;height:16cqw;margin:-8cqw 0 0 -8cqw;border-radius:50%;background:rgba(0,0,0,.45)}
.ov .play::after{content:"";position:absolute;left:39%;top:30%;border-style:solid;border-width:3.2cqw 0 3.2cqw 5.4cqw;border-color:transparent transparent transparent #fff}
.rui.parado .ov .play{display:block}
.ojoB{background:none;border:1px solid var(--ln);color:var(--tx);border-radius:8px;padding:6px 12px;font:600 13px/1 inherit;cursor:pointer}
.dos .r916{width:90px;aspect-ratio:9/16}.dos .r34{width:90px;aspect-ratio:3/4}
.dos canvas{width:100%;height:100%;border-radius:4px;background:var(--bg3);display:block;margin-bottom:6px}
.tabsP{display:flex;border-bottom:1px solid var(--ln)}.tabsP button{flex:1;padding:12px 0;font-weight:600;color:var(--tx2);border-bottom:1px solid transparent}.tabsP button.on{color:var(--tx);border-bottom-color:var(--tx)}
.yo{display:flex;align-items:center;gap:10px;padding:16px 16px 10px;font-weight:600}.yo .ava{width:28px;height:28px;padding:1.5px}.yo .ava i{font-size:12px;border-width:1.5px}
.yo small{font-weight:400;color:var(--tx2)}
textarea.desc{border:0;outline:0;resize:none;width:100%;min-height:170px;padding:0 16px;font-size:16px;line-height:22px}
.cont{color:var(--tx2);font-size:12px;text-align:right;padding:4px 16px 10px;border-bottom:1px solid var(--ln)}
.fila{border-bottom:1px solid var(--ln);padding:14px 16px}
.fila>label,.fila>.et{display:flex;justify-content:space-between;align-items:center;font-size:16px;margin-bottom:10px}
.fila input[type=text],.fila input[type=date],.fila input[type=time],.fila select{border:1px solid var(--ln);border-radius:8px;padding:9px 10px;width:100%;background:var(--bg2)}
.colabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.colabs:empty{display:none}
.ch{display:inline-flex;align-items:center;gap:6px;background:var(--bg3);border-radius:999px;padding:5px 10px;font-weight:600;font-size:13px}
.ch.sug{background:none;border:1px dashed var(--ln);color:var(--tx2);font-weight:500}
.hora{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px}
.rapidas{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.rapidas button{border:1px solid var(--ln);border-radius:999px;padding:5px 10px;font-size:13px}.rapidas button.on{border-color:var(--az);color:var(--az)}
.aviso{margin-top:10px;font-size:13px;color:var(--tx2);line-height:18px}.aviso b{color:var(--tx)}
.sw{position:relative;width:44px;height:26px;flex:none}.sw input{opacity:0;width:0;height:0;position:absolute}
.sw span{position:absolute;inset:0;border-radius:999px;background:var(--ln);transition:.2s}.sw span::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}
.sw input:checked+span{background:var(--az)}.sw input:checked+span::after{transform:translateX(18px)}.sw input:disabled+span{opacity:.4}
.red{display:flex;align-items:center;gap:10px;font-size:15px;margin-bottom:12px;cursor:pointer}.red:last-child{margin:0}.red div{flex:1}.red small{display:block;color:var(--tx2);font-size:12px}
.barra{height:3px;background:transparent}.barra i{display:block;height:100%;width:0;background:var(--az);transition:width .2s}
.estado{padding:10px 16px;font-size:13px}.estado:empty{display:none}
.det .lienzo{background:#000}
.redesE{padding:4px 16px 12px}
.re{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--ln)}.re:last-child{border:0}
.re .pt{width:28px;height:28px;font-size:11px;background:var(--tx2)}.re div{flex:1}.re small{display:block;color:var(--tx2)}
.re .err{color:var(--rj);font-size:13px;margin-top:4px;display:block}
.cap{padding:0 16px 12px;white-space:pre-wrap;word-wrap:break-word}.cap b{margin-right:6px}
.tt{margin:0 16px 12px;padding:12px;border-radius:10px;background:var(--bg2);border:1px solid var(--ln)}
.tt h4{margin:0 0 8px;font-size:14px}.tt .acc{display:flex;gap:8px;flex-wrap:wrap}
.pieD{margin-top:auto;border-top:1px solid var(--ln);padding:12px 16px;display:flex;gap:8px;flex-wrap:wrap}
.cuando{color:var(--tx2);font-size:12px;text-transform:uppercase;letter-spacing:.2px;padding:0 16px 12px}
.hoja{background:var(--bg);border-radius:12px;width:min(100%,400px);overflow:hidden;box-shadow:var(--sh)}
.hoja>button{display:block;width:100%;padding:14px;border-top:1px solid var(--ln);font-size:14px}
.hoja .txt{padding:24px 20px;text-align:center}.hoja .txt h4{margin:0 0 6px;font-size:18px;font-weight:600}.hoja .txt p{margin:0;color:var(--tx2)}
.revs{text-align:left;margin-top:16px;display:grid;gap:8px}.revs div{display:flex;gap:8px}.revs .ok{color:var(--vd);font-weight:700}.revs .no{color:var(--rj);font-weight:700}
#login{max-width:350px;margin:60px auto;border:1px solid var(--ln);padding:40px;text-align:center}
#login .marca{font-size:38px;margin:10px 0 30px}#login input{width:100%;border:1px solid var(--ln);border-radius:4px;padding:10px;background:var(--bg2);margin-bottom:10px}
#login .btn{width:100%}#lerr{color:var(--rj);margin-top:14px}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:12px 18px;border-radius:8px;z-index:40;font-weight:600;box-shadow:var(--sh);max-width:90vw;text-align:center}
.toast[hidden]{display:none}
@media (max-width:735px){
 main{padding:16px 0 80px}.perfil{padding:0 16px 20px;gap:20px}.perfil .ava{width:77px;height:77px}.cifras{gap:18px}
 .tabs{gap:0;justify-content:space-around}.grid{gap:2px}.cel .pie{font-size:10px;padding:16px 5px 5px}.pt{width:16px;height:16px;font-size:8px}
 .velo{padding:0;align-items:stretch}.caja{max-height:none;height:100%;width:100%!important;border-radius:0}
 .cuerpo{flex-direction:column;overflow:auto}.lienzo{min-height:auto;flex:none}.vista img,.vista video,.vista canvas{max-height:48vh}
 .lado{width:auto;border-left:0;border-top:1px solid var(--ln);overflow:visible}.cerrarX{display:none}#vDet .cerrarX{display:grid;place-items:center;width:36px;height:36px;top:10px;right:10px;border-radius:50%;background:rgba(0,0,0,.6);z-index:22}
 .perfil h1 .btn,.perfil h1 .btn2{flex:1;text-align:center;padding:7px 10px}.det .cab{display:flex}
}
</style></head><body>
<svg width="0" height="0" style="position:absolute"><defs>
<symbol id="i-mas" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-reel" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 8h20M9 2l3 6M15 2l3 6" stroke="currentColor" stroke-width="2"/><path d="M10 12v6l5-3z" fill="currentColor"/></symbol>
<symbol id="i-carr" viewBox="0 0 24 24"><rect x="2" y="7" width="15" height="15" rx="2" fill="currentColor"/><path d="M7 4V3a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-1" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-reloj" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-cuad" viewBox="0 0 24 24"><path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></symbol>
<symbol id="i-atras" viewBox="0 0 24 24"><path d="M21 12H4M10 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-izq" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></symbol>
<symbol id="i-der" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></symbol>
<symbol id="i-escudo" viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-fotos" viewBox="0 0 96 78"><rect x="4" y="10" width="52" height="46" rx="8" transform="rotate(-6 30 33)" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="26" r="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 50l14-14 10 9 12-13" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="22" width="50" height="50" rx="8" transform="rotate(5 65 47)" fill="var(--bg)" stroke="currentColor" stroke-width="3"/><path d="M58 36v22l18-11z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></symbol>
</defs></svg>

<div id="login" hidden><div class="marca">Jumalancers<b>.</b></div><input id="clave" type="password" placeholder="Clave del panel" autocomplete="current-password"><button class="btn" onclick="entrar()">Entrar</button><div id="lerr"></div></div>

<div id="app" hidden>
<div class="top"><div class="in"><div class="marca">Jumalancers<b>.</b></div><div class="acc">
<button title="Revisar conexión con Meta" onclick="revisar()"><svg class="ico"><use href="#i-escudo"/></svg></button>
<button title="Crear" onclick="abrirCrear()"><svg class="ico"><use href="#i-mas"/></svg></button></div></div></div>
<main>
<section class="perfil"><div class="ava" id="avaP"><i>J</i></div><div><h1><span id="nomP">jumalancers</span> <button class="btn" onclick="abrirCrear()">Crear publicación</button><button class="btn2" onclick="revisar()">Revisar conexión</button></h1>
<div class="cifras"><span><b id="nProg">0</b> programadas</span><span><b id="nPub">0</b> publicadas</span></div>
<p>Programa aquí y el bot lo sube solo a Instagram y Facebook. Para TikTok te avisa y lo subes tú.</p></div></section>
<nav class="tabs"><button class="on" data-t="prog" onclick="verTab('prog')"><svg class="ico"><use href="#i-reloj"/></svg>Programadas</button><button data-t="pub" onclick="verTab('pub')"><svg class="ico"><use href="#i-cuad"/></svg>Publicadas</button></nav>
<div id="grid" class="grid"></div>
</main></div>

<div id="vCrear" class="velo" hidden><button class="cerrarX" onclick="cerrarCrear()"><svg class="ico"><use href="#i-x"/></svg></button>
<div class="caja" id="cCrear"><div class="cab"><div id="cIzq"></div><h3 id="cTit"></h3><div id="cDer"></div></div><div class="barra"><i id="prog"></i></div><div class="cuerpo" id="cCuerpo"></div></div></div>
<div id="vDet" class="velo" hidden><button class="cerrarX" onclick="cerrar('vDet')"><svg class="ico"><use href="#i-x"/></svg></button><div class="caja det" id="cDet"></div></div>
<div id="vHoja" class="velo" hidden><div class="hoja" id="hoja"></div></div>
<div id="toast" class="toast" hidden></div>
<input id="fArch" type="file" accept="video/mp4,video/quicktime,image/jpeg,image/png,image/webp" multiple hidden>
<input id="fPort" type="file" accept="image/*" hidden>

<script>
var $=function(s){return document.querySelector(s)};
var CLAVE=localStorage.getItem("panelClave")||"",PS=[],TAB="prog";
var PERFIL={username:"jumalancers",foto:""},CUENTAS=JSON.parse(localStorage.getItem("cuentas")||"{}");
var OJO=localStorage.getItem("ojoIG")!=="0";
function SV(d,f){return '<svg viewBox="0 0 24 24" fill="'+(f?"currentColor":"none")+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+"</svg>"}
var ICO={cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
 cor:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
 com:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
 rep:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 env:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
 mas:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'};
function ruiNom(cs){return esc(PERFIL.username)+(cs&&cs.length?" <small>y</small> "+cs.map(esc).join(", "):"")}
function ruiCap(t){return esc(String(t||"").replace(/\s+/g," ").trim())}
function fotoP(){return PERFIL.foto?'<img src="'+esc(PERFIL.foto)+'" alt="">':"<i></i>"}
// Vista previa con los botones de Instagram encima, para ver qué tapa la interfaz
function RUI(media,texto,cs){var vid=media.indexOf("<video")===0;
 return '<div class="ruiW"><div class="rui'+(OJO?"":" sin")+(vid?" parado":"")+'">'+media+'<div class="ov"><div class="gr2"></div><div class="gr"></div><div class="arr"><span>Reels</span>'+SV(ICO.cam)+'</div><div class="play"></div>'+
 '<div class="der"><span>'+SV(ICO.cor)+'1,284</span><span>'+SV(ICO.com)+'86</span><span>'+SV(ICO.rep)+'32</span><span>'+SV(ICO.env)+'57</span><span>'+SV(ICO.mas,1)+'</span><span class="aud">'+fotoP()+'</span></div>'+
 '<div class="izq"><div class="yo2">'+fotoP()+'<span class="nm">'+ruiNom(cs)+'</span><span class="seg">Seguir</span></div><div class="cap2">'+ruiCap(texto)+'</div><div class="mus">♫ '+esc(PERFIL.username)+" · Audio original</div></div></div></div>"+
 '<button type="button" class="ojoB" onclick="ojoIG()">'+(OJO?"Ocultar botones de Instagram":"Ver como en Instagram")+"</button></div>"}
function VID(src,poster){return '<video src="'+src+'"'+(poster?' poster="'+poster+'"':"")+(OJO?"":" controls")+' loop playsinline preload="metadata" onclick="tocarV(this)" onplay="parado(this,0)" onpause="parado(this,1)"></video>'}
function parado(v,s){v.parentNode.classList.toggle("parado",!!s)}
function tocarV(v){if(!OJO)return;if(v.paused){v.muted=false;v.play()}else v.pause()}
function ojoIG(){OJO=!OJO;localStorage.setItem("ojoIG",OJO?"1":"0");document.querySelectorAll(".rui").forEach(function(r){r.classList.toggle("sin",!OJO);var v=r.querySelector("video");if(v)v.controls=!OJO});
 document.querySelectorAll(".ojoB").forEach(function(b){b.textContent=OJO?"Ocultar botones de Instagram":"Ver como en Instagram"})}
function AVA(){return '<div class="ava">'+(PERFIL.foto?'<img src="'+esc(PERFIL.foto)+'" alt="" onerror="this.outerHTML=\'<i>J</i>\'">':"<i>J</i>")+"</div>"}
function FI(u){var c=CUENTAS[u]||{};return c.foto?'<img class="fi" src="'+esc(c.foto)+'" alt="" onerror="this.outerHTML=\'<span class=fi>'+esc(u[0].toUpperCase())+'</span>\'">':'<span class="fi">'+esc((u[0]||"?").toUpperCase())+"</span>"}
function cargarPerfil(){api("perfil").then(function(p){if(!p.username)return;PERFIL=p;$("#nomP").textContent=p.username;$("#avaP").outerHTML=AVA().replace('class="ava"','class="ava" id="avaP"')}).catch(function(){})}
var SLOT=5*60e3,PREP=20*60e3,MAXB=25*1024*1024;
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
function aviso(t){var e=$("#toast");e.textContent=t;e.hidden=false;clearTimeout(aviso.t);aviso.t=setTimeout(function(){e.hidden=true},4000)}
function api(ruta,op){op=op||{};var h=Object.assign({"x-clave":CLAVE},op.headers||{});
 return fetch("/panel/api/"+ruta,Object.assign({},op,{headers:h})).then(function(r){return r.json().catch(function(){return{}}).then(function(d){
  if(r.status===401){localStorage.removeItem("panelClave");mostrar(false);throw new Error("Clave incorrecta")}
  if(!r.ok)throw new Error(d.error||("Error "+r.status));return d})})}
function subir(blob,tipo,alAvance){return new Promise(function(ok,mal){var x=new XMLHttpRequest();x.open("POST","/panel/api/archivo");
 x.setRequestHeader("x-clave",CLAVE);x.setRequestHeader("Content-Type",tipo);
 x.upload.onprogress=function(e){if(e.lengthComputable&&alAvance)alAvance(e.loaded/e.total)};
 x.onload=function(){var d={};try{d=JSON.parse(x.responseText)}catch(e){}if(x.status===200&&d.clave)ok(d.clave);else mal(new Error(d.error||("Error "+x.status)))};
 x.onerror=function(){mal(new Error("Se cortó la conexión al subir"))};x.send(blob)})}
function mostrar(dentro){$("#login").hidden=dentro;$("#app").hidden=!dentro;if(dentro){cargar();cargarPerfil()}}
function entrar(){CLAVE=$("#clave").value.trim();api("lista").then(function(){localStorage.setItem("panelClave",CLAVE);mostrar(true)}).catch(function(e){$("#lerr").textContent=e.message})}
$("#clave").addEventListener("keydown",function(e){if(e.key==="Enter")entrar()});
function abrir(id){$("#"+id).hidden=false;document.body.style.overflow="hidden"}
function cerrar(id){[].forEach.call(document.querySelectorAll("#"+id+" video"),function(v){v.pause()});$("#"+id).hidden=true;if([].every.call(document.querySelectorAll(".velo"),function(v){return v.hidden}))document.body.style.overflow=""}
["vDet","vHoja"].forEach(function(id){$("#"+id).addEventListener("click",function(e){if(e.target===this)cerrar(id)})});

/* deslizar con el dedo o arrastrando el mouse, como en Instagram */
function deslizar(el,ant,sig2){if(!el)return;var x0=null;el.style.touchAction="pan-y";
 el.addEventListener("pointerdown",function(e){if(e.target.closest("button,video"))return;x0=e.clientX;try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener("pointerup",function(e){if(x0==null)return;var d=e.clientX-x0;x0=null;if(Math.abs(d)>40)(d<0?sig2:ant)()});
 el.addEventListener("pointercancel",function(){x0=null});el.addEventListener("dragstart",function(e){e.preventDefault()})}
/* ---------- fechas ---------- */
function dosD(n){return String(n).padStart(2,"0")}
function horaTxt(ms){return new Date(ms).toLocaleTimeString("es-MX",{hour:"numeric",minute:"2-digit"})}
function fecha(ms,corta){var d=new Date(ms),hoy=new Date(),man=new Date();man.setDate(hoy.getDate()+1);
 var dia=d.toDateString()===hoy.toDateString()?"Hoy":d.toDateString()===man.toDateString()?"Mañana":d.toLocaleDateString("es-MX",corta?{weekday:"short",day:"numeric",month:"short"}:{weekday:"long",day:"numeric",month:"long"});
 return dia+(corta?" · ":" a las ")+horaTxt(ms)}
function finalizada(p){return Object.values(p.redes).every(function(r){return r.estado==="publicado"})}

/* ---------- cuadrícula ---------- */
var LET={instagram:"IG",facebook:"FB",tiktok:"TT"},NOM={instagram:"Instagram",facebook:"Facebook",tiktok:"TikTok"};
var EST={pendiente:"Programada",contenedor:"Preparando en Instagram",publicado:"Publicada",error:"Falló",aviso:"Te toca subirlo"};
function miniatura(p){var a=p.portada||p.archivos[0];
 if(p.tipo==="reel"&&!p.portada)return '<video src="/archivo/'+a.clave+'#t=0.5" muted playsinline preload="metadata"></video>';
 return '<img loading="lazy" src="/archivo/'+a.clave+'" alt="">'}
function cargar(){return api("lista").then(function(d){PS=d.publicaciones;pintar()}).catch(function(e){$("#grid").innerHTML='<div class="vacio">'+esc(e.message)+"</div>"})}
function verTab(t){TAB=t;[].forEach.call(document.querySelectorAll(".tabs button"),function(b){b.classList.toggle("on",b.dataset.t===t)});pintar()}
function pintar(){var prog=PS.filter(function(p){return!finalizada(p)}),pub=PS.filter(finalizada).reverse();
 $("#nProg").textContent=prog.length;$("#nPub").textContent=pub.length;
 var l=TAB==="prog"?prog:pub;
 if(!l.length){$("#grid").innerHTML='<div class="vacio"><div class="circ"><svg class="ico"><use href="#i-'+(TAB==="prog"?"reloj":"cuad")+'"/></svg></div><h2>'+(TAB==="prog"?"Nada programado":"Aún no hay publicaciones")+"</h2>"+(TAB==="prog"?'<button class="lnk" onclick="abrirCrear()">Programa tu primera publicación</button>':"<p>Aquí aparecen cuando el bot las sube.</p>")+"</div>";return}
 $("#grid").innerHTML=l.map(function(p){
  var pts=Object.keys(p.redes).map(function(r){return '<span class="pt '+p.redes[r].estado+'" title="'+NOM[r]+": "+EST[p.redes[r].estado]+'">'+LET[r]+"</span>"}).join("");
  var tipo=p.tipo==="reel"?"reel":p.tipo==="carrusel"?"carr":"";
  return '<div class="cel" onclick="detalle(\''+p.id+'\')">'+miniatura(p)+(tipo?'<span class="tipo"><svg class="ico"><use href="#i-'+tipo+'"/></svg></span>':"")+'<div class="pie"><span>'+esc(fecha(p.cuando,true))+'</span><span class="pts">'+pts+"</span></div></div>"}).join("")}

/* ---------- detalle ---------- */
var DI=0,DET=null;
function pAct(){return PS.find(function(x){return x.id===DET})}
function detalle(id){DET=id;DI=0;var p=pAct();if(!p)return;pintarDet(p);abrir("vDet")}
function vistaDet(p){if(p.tipo==="reel")return RUI(VID("/archivo/"+p.archivos[0].clave,p.portada?"/archivo/"+p.portada.clave:""),p.descripcion,p.colaboradores);
 var n=p.archivos.length,s='<img src="/archivo/'+p.archivos[DI].clave+'" alt="">';
 if(n>1){if(DI>0)s+='<button class="flecha i" onclick="DI--;pintarDet(pAct())"><svg class="ico"><use href="#i-izq"/></svg></button>';
  if(DI<n-1)s+='<button class="flecha d" onclick="DI++;pintarDet(pAct())"><svg class="ico"><use href="#i-der"/></svg></button>';
  s+='<div class="puntos">'+p.archivos.map(function(_,i){return "<i"+(i===DI?' class="on"':"")+"></i>"}).join("")+"</div>"}
 return s}
function pintarDet(p){
 var redes=Object.keys(p.redes).map(function(r){var s=p.redes[r];
  var txt=s.estado==="publicado"?(s.aMano?"La subiste tú":"Publicada "+(s.en?fecha(s.en,true):"")):s.estado==="pendiente"?(r==="instagram"?"Sale en punto":"Sale a la hora (tarda 1–3 min en aparecer)"):s.estado==="contenedor"?"Instagram ya la está preparando":EST[s.estado];
  return '<div class="re"><span class="pt '+s.estado+'">'+LET[r]+"</span><div><b>"+NOM[r]+"</b><small>"+esc(txt)+(s.enlace?' · <a class="lnk" href="'+esc(s.enlace)+'" target="_blank" rel="noopener">Ver</a>':"")+"</small>"+(s.error?'<span class="err">'+esc(s.error)+"</span>":"")+"</div></div>"}).join("");
 var tt=p.redes.tiktok&&p.redes.tiktok.estado==="aviso"?'<div class="tt"><h4>TikTok: súbelo tú '+(p.cuando>Date.now()?"a las "+horaTxt(p.cuando):"ahora")+'</h4><div class="acc"><button class="btn2" onclick="copiar()">Copiar descripción</button>'+p.archivos.map(function(a,i){return '<a class="btn2" href="/archivo/'+a.clave+'" download="'+esc(a.nombre||("archivo-"+(i+1)))+'">Descargar'+(p.archivos.length>1?" "+(i+1):"")+"</a>"}).join("")+'<button class="btn" onclick="hacer(\'tiktok\')">Ya lo subí</button></div></div>':"";
 var edi=editable(p),err=Object.values(p.redes).some(function(s){return s.estado==="error"}),pend=Object.values(p.redes).some(function(s){return s.estado==="pendiente"||s.estado==="contenedor"});
 var colab=p.colaboradores.length?" <small>y</small> "+p.colaboradores.map(esc).join(", "):"";
 $("#cDet").innerHTML='<div class="cuerpo"><div class="lienzo"><div class="vista">'+vistaDet(p)+'</div></div><div class="lado">'+
  '<div class="yo">'+AVA()+'<span>'+esc(PERFIL.username)+colab+"</span></div>"+
  '<div class="cuando">'+(finalizada(p)?"Publicada":"Programada")+" · "+esc(fecha(p.cuando))+"</div>"+
  (p.descripcion?'<div class="cap"><b>'+esc(PERFIL.username)+'</b>'+esc(p.descripcion)+"</div>":"")+tt+'<div class="redesE">'+redes+"</div>"+
  '<div class="pieD">'+(pend?'<button class="btn" onclick="hacer(\'ahora\',this)">Publicar ahora</button>':"")+(err?'<button class="btn" onclick="hacer(\'reintentar\',this)">Reintentar</button>':"")+(edi?'<button class="btn2" onclick="editarDet()">Editar</button>':"")+
  '<button class="btn2 rojo" onclick="borrar(this)">Eliminar</button><button class="btn2" onclick="cerrar(\'vDet\')">Cerrar</button></div></div></div>';
 if(p.archivos.length>1)deslizar($("#cDet .vista"),function(){if(DI>0){DI--;pintarDet(pAct())}},function(){if(DI<p.archivos.length-1){DI++;pintarDet(pAct())}})}

/* ---------- editar una programada ---------- */
function editable(p){return!Object.values(p.redes).some(function(s){return s.estado==="publicado"&&!s.aMano})&&!(p.cuando<=Date.now()&&Object.values(p.redes).some(function(s){return s.estado==="contenedor"}))}
var ED=null;
function editarDet(){var p=pAct();if(!p)return;ED={portada:p.portada||null,nueva:null};
 var d=new Date(p.cuando);
 var redes=["instagram","facebook","tiktok"].map(function(r){return '<label class="red"><div>'+NOM[r]+"<small>"+(r==="tiktok"?"Te aviso a la hora y lo subes tú":r==="instagram"?"Con tus colaboradores":"Sin colaboradores")+'</small></div><span class="sw"><input type="checkbox" data-er="'+r+'"'+(p.redes[r]?" checked":"")+"><span></span></span></label>"}).join("");
 var port=p.tipo==="reel"?'<div class="fila"><div class="et">Portada</div><div class="eport"><div class="ep" id="ePrev">'+(p.portada?'<img src="/archivo/'+p.portada.clave+'" alt="">':"<span>Sin portada</span>")+'</div><div><button type="button" class="btn2" onclick="$(\'#fEd\').click()">Cambiar portada</button>'+(p.portada?' <button type="button" class="btn2" onclick="quitarPortEd()">Quitar</button>':"")+'<p class="nota">Imagen vertical 9:16 (1080×1920).</p></div></div><input type="file" id="fEd" accept="image/*" hidden onchange="portEd(this)"></div>':"";
 $("#cDet .lado").innerHTML='<div class="yo">'+AVA()+'<span>Editar publicación</span></div>'+
  '<textarea class="desc" id="eDesc" maxlength="2200">'+esc(p.descripcion||"")+'</textarea>'+
  '<div class="fila"><label for="eCol">Colaboradores <small style="color:var(--tx2);font-size:12px">separados por coma, solo Instagram</small></label><input type="text" id="eCol" autocapitalize="off" spellcheck="false" value="'+esc(p.colaboradores.join(", "))+'"></div>'+
  '<div class="fila"><div class="et">Fecha y hora</div><input type="date" id="eDia" value="'+ymd(d)+'"><input type="time" id="eHora" step="300" value="'+dosD(d.getHours())+":"+dosD(d.getMinutes())+'" style="margin-top:8px"><p class="nota">Las horas van de 5 en 5 minutos.</p></div>'+
  port+'<div class="fila"><div class="et">Compartir en</div>'+redes+'</div>'+
  '<div class="pieD"><button class="btn" id="bEd" onclick="guardarEd()">Guardar cambios</button><button class="btn2" onclick="pintarDet(pAct())">Cancelar</button></div>'}
function portEd(inp){var f=inp.files[0];if(!f)return;ED.nueva=f;ED.portada=null;$("#ePrev").innerHTML='<img src="'+URL.createObjectURL(f)+'" alt="">'}
function quitarPortEd(){ED.nueva=null;ED.portada=null;$("#ePrev").innerHTML="<span>Sin portada</span>"}
function guardarEd(){var b=$("#bEd"),p=pAct();var h=($("#eHora").value||"").split(":"),d=new Date($("#eDia").value+"T00:00");
 if(isNaN(d)||h.length<2)return aviso("Revisa la fecha y la hora");
 var m=Math.round(Number(h[1])/5)*5;d.setHours(Number(h[0]),m,0,0);
 var datos={descripcion:$("#eDesc").value,colaboradores:$("#eCol").value.split(/[\s,]+/).map(limpio).filter(Boolean),cuando:d.getTime(),
  redes:[].filter.call(document.querySelectorAll("[data-er]"),function(c){return c.checked}).map(function(c){return c.dataset.er})};
 b.disabled=true;b.textContent="Guardando…";
 var paso=Promise.resolve();
 if(p.tipo==="reel"){if(ED.nueva)paso=aJpeg(ED.nueva).then(function(j){return subir(j,"image/jpeg")}).then(function(cl){datos.portada={clave:cl,tipo:"image/jpeg"}});else if(!ED.portada&&p.portada)datos.portada=null}
 paso.then(function(){return api("editar?id="+DET,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(datos)})})
  .then(function(){return cargar()}).then(function(){pintarDet(pAct());aviso("Cambios guardados")})
  .catch(function(e){aviso(e.message);b.disabled=false;b.textContent="Guardar cambios"})}
function copiar(){navigator.clipboard.writeText(pAct().descripcion).then(function(){aviso("Descripción copiada")})}
function hacer(acc,b){if(b)b.disabled=true;return api(acc+"?id="+DET,{method:"POST"}).then(function(){return cargar()}).then(function(){var p=pAct();if(p)pintarDet(p);else cerrar("vDet");
 aviso(acc==="ahora"?"Publicando. Si Instagram sigue procesando el video, sale en unos minutos.":acc==="tiktok"?"Marcada como subida":"Se volverá a intentar en la siguiente vuelta (máx. 5 min)")}).catch(function(e){aviso(e.message);if(b)b.disabled=false})}
function borrar(b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent="¿Seguro? Toca otra vez";setTimeout(function(){delete b.dataset.ok;b.textContent="Eliminar"},4000);return}
 api("borrar?id="+DET,{method:"POST"}).then(function(){cerrar("vDet");aviso("Eliminada");cargar()}).catch(function(e){aviso(e.message)})}

/* ---------- revisar conexión ---------- */
function revisar(){$("#hoja").innerHTML='<div class="txt"><h4>Revisando conexión…</h4><p>Preguntándole a Meta.</p></div>';abrir("vHoja");
 api("revisar").then(function(d){var p=d.permisos||{};var fila=function(ok,t){return '<div><span class="'+(ok?"ok":"no")+'">'+(ok?"✓":"✕")+"</span><span>"+t+"</span></div>"};
  var cupo=d.cupoInstagram&&d.cupoInstagram.data&&d.cupoInstagram.data[0];
  var items=[fila(d.usa==="PUBLICAR_TOKEN","Token de publicar cargado"),
   fila(p.valido&&!p.error,p.error?"Token: "+esc(p.error):"Token válido · caduca: "+(p.caduca==="nunca"?"nunca":esc(new Date(p.caduca).toLocaleDateString("es-MX")))),
   fila(p.faltan&&!p.faltan.length,p.faltan&&p.faltan.length?"Faltan permisos: "+esc(p.faltan.join(", ")):"Permisos para publicar"),
   fila(d.instagram&&d.instagram.username,d.instagram&&d.instagram.username?"Instagram @"+esc(d.instagram.username):"Instagram: "+esc(d.instagram&&d.instagram.error)),
   fila(d.facebook&&d.facebook.name&&d.facebookConTokenDePublicar,d.facebook&&d.facebook.name?"Facebook: "+esc(d.facebook.name):"Facebook: "+esc(d.facebook&&d.facebook.error))];
  if(cupo)items.push(fila(true,"Hoy llevas "+cupo.quota_usage+" de "+((cupo.config&&cupo.config.quota_total)||100)+" publicaciones por API en Instagram"));
  var ok=items.join("").indexOf('class="no"')<0;
  $("#hoja").innerHTML='<div class="txt"><h4>'+(ok?"Todo listo para publicar":"Algo falta")+"</h4><p>"+(ok?"El bot puede subir a Instagram y Facebook.":"Mándale captura de esto a Claude.")+'</p><div class="revs">'+items.join("")+'</div></div><button onclick="cerrar(\'vHoja\')">Cerrar</button>'})
 .catch(function(e){$("#hoja").innerHTML='<div class="txt"><h4>No se pudo revisar</h4><p>'+esc(e.message)+'</p></div><button onclick="cerrar(\'vHoja\')">Cerrar</button>'})}

/* ---------- crear: 1 archivos → 2 portada u orden → 3 texto, colaboradores y hora ---------- */
var C=null,V=null;
function nuevo(r){return{paso:1,files:[],urls:[],sel:0,video:false,portada:false,t:0,dur:0,colabs:[],cuando:null,redes:r||{instagram:true,facebook:true,tiktok:false}}}
function abrirCrear(){C=nuevo();pasoCrear();abrir("vCrear")}
function cerrarCrear(forzar){if(!C)return cerrar("vCrear");if(C.subiendo)return;
 if(!forzar&&C.files.length){$("#hoja").innerHTML='<div class="txt"><h4>¿Descartar publicación?</h4><p>Si sales, se perderán los cambios.</p></div><button class="rojo" style="font-weight:700" onclick="cerrar(\'vHoja\');cerrarCrear(true)">Descartar</button><button onclick="cerrar(\'vHoja\')">Cancelar</button>';abrir("vHoja");return}
 C.urls.forEach(function(u){URL.revokeObjectURL(u)});C=null;V=null;cerrar("vCrear")}
$("#vCrear").addEventListener("click",function(e){if(e.target===this)cerrarCrear()});
function cab(izq,tit,der){$("#cIzq").innerHTML=izq;$("#cTit").textContent=tit;$("#cDer").innerHTML=der}
var ATR='<button title="Atrás" onclick="atras()"><svg class="ico"><use href="#i-atras"/></svg></button>';
function atras(){if(C.paso===2){C.urls.forEach(function(u){URL.revokeObjectURL(u)});C=nuevo(C.redes)}else C.paso--;pasoCrear()}
function sig(){if(C.paso===2&&C.video&&C.portada){blobPortada().then(function(b){if(b){C.portadaUrl=URL.createObjectURL(b);C.urls.push(C.portadaUrl)}C.paso=3;pasoCrear()})}else{C.paso++;pasoCrear()}}
var SIG='<button class="lnk" onclick="sig()">Siguiente</button>';
function pasoCrear(){var cu=$("#cCuerpo");$("#cCrear").style.width=C.paso===1?"min(100%,620px)":"";
 if(C.paso===1){cab('<button title="Cerrar" onclick="cerrarCrear()"><svg class="ico"><use href="#i-x"/></svg></button>',"Crear nueva publicación","");
  cu.innerHTML='<div class="lienzo" style="background:var(--bg)"><div class="soltar" id="zona"><svg style="width:96px;height:78px"><use href="#i-fotos"/></svg><p>Arrastra las fotos y los videos aquí</p><button class="btn" onclick="$(\'#fArch\').click()">'+(matchMedia("(pointer:coarse)").matches?"Elegir del teléfono":"Seleccionar de la computadora")+'</button><small style="color:var(--tx2)">Reel: 1 video MP4 con tu música ya puesta<br>Carrusel: de 2 a 10 fotos · Máximo 25 MB cada archivo</small></div></div>';
  var z=$("#zona");["dragenter","dragover"].forEach(function(t){z.addEventListener(t,function(e){e.preventDefault();z.classList.add("sobre")})});
  ["dragleave","drop"].forEach(function(t){z.addEventListener(t,function(e){e.preventDefault();z.classList.remove("sobre")})});
  z.addEventListener("drop",function(e){elegir([].slice.call(e.dataTransfer.files))});return}
 if(C.paso===2&&C.video){cab(ATR,"Portada",SIG);pasoPortada();return}
 if(C.paso===2){cab(ATR,C.files.length>1?"Orden del carrusel":"Vista previa",SIG);
  cu.innerHTML='<div class="lienzo" style="flex-direction:column;align-items:stretch"><div class="vista" id="vImg" style="flex:1;min-height:380px"></div><div class="tira" id="tira"></div></div>';pintarImgs();return}
 cab(ATR,"Programar publicación",'<button class="lnk" id="bProg" onclick="programar()">Programar</button>');pasoDatos()}
$("#fArch").addEventListener("change",function(){elegir([].slice.call(this.files));this.value=""});
function elegir(fs){if(!fs.length)return;var vids=fs.filter(function(f){return/^video\//.test(f.type)}),imgs=fs.filter(function(f){return/^image\//.test(f.type)});
 if(vids.length&&(vids.length>1||imgs.length))return aviso("Un reel lleva un solo video, sin fotos");
 if(!vids.length&&!imgs.length)return aviso("Ese archivo no es foto ni video");
 if(imgs.length>10)return aviso("Máximo 10 fotos por carrusel");
 var grande=fs.find(function(f){return f.size>MAXB});if(grande)return aviso(grande.name+" pasa de 25 MB. Expórtalo más ligero (1080p).");
 C.files=vids.length?vids:imgs;C.urls=C.files.map(function(f){return URL.createObjectURL(f)});C.video=!!vids.length;C.sel=0;
 C.paso=2;pasoCrear()}
function pintarImgs(){var n=C.files.length,s='<img src="'+C.urls[C.sel]+'">';
 if(C.sel>0)s+='<button class="flecha i" onclick="C.sel--;pintarImgs()"><svg class="ico"><use href="#i-izq"/></svg></button>';
 if(C.sel<n-1)s+='<button class="flecha d" onclick="C.sel++;pintarImgs()"><svg class="ico"><use href="#i-der"/></svg></button>';
 if(n>1)s+='<div class="puntos">'+C.files.map(function(_,i){return "<i"+(i===C.sel?' class="on"':"")+"></i>"}).join("")+"</div>";$("#vImg").innerHTML=s;if(!$("#vImg").dataset.d){$("#vImg").dataset.d=1;deslizar($("#vImg"),function(){if(C.sel>0){C.sel--;pintarImgs()}},function(){if(C.sel<C.files.length-1){C.sel++;pintarImgs()}})}
 $("#tira").innerHTML=C.urls.map(function(u,i){return '<div class="mini'+(i===C.sel?" on":"")+'" onclick="C.sel='+i+';pintarImgs()"><img src="'+u+'"><span class="n">'+(i+1)+'</span><button class="q" title="Quitar" onclick="event.stopPropagation();quitar('+i+')">×</button></div>'}).join("")+
  (n>1?'<div style="display:flex;flex-direction:column;gap:8px;flex:none;padding-left:6px"><button class="btn2" '+(C.sel===0?"disabled":"")+' onclick="mover(-1)">← Antes</button><button class="btn2" '+(C.sel===n-1?"disabled":"")+' onclick="mover(1)">Después →</button></div>':"")+
  (n<10?'<button class="btn2" style="flex:none" onclick="masFotos()">+ Agregar</button>':"")}
function mover(d){var i=C.sel,j=i+d;[C.files,C.urls].forEach(function(a){var t=a[i];a[i]=a[j];a[j]=t});C.sel=j;pintarImgs()}
function quitar(i){URL.revokeObjectURL(C.urls[i]);C.files.splice(i,1);C.urls.splice(i,1);if(!C.files.length){atras();return}C.sel=Math.min(C.sel,C.files.length-1);pasoCrear()}
function masFotos(){var f=document.createElement("input");f.type="file";f.accept="image/*";f.multiple=true;f.onchange=function(){var n=[].slice.call(f.files).filter(function(x){return/^image\//.test(x.type)&&x.size<=MAXB});
 n=n.slice(0,10-C.files.length);n.forEach(function(x){C.files.push(x);C.urls.push(URL.createObjectURL(x))});C.sel=C.files.length-1;pasoCrear()};f.click()}

/* portada: tira de cuadros del video, como en Instagram */
function pasoPortada(){$("#cCuerpo").innerHTML='<div class="lienzo"><div class="vista">'+RUI('<canvas id="cvG"></canvas>',C.desc,C.colabs)+'</div></div><div class="lado"><div class="tabsP"><button id="tpV" onclick="modoPort(false)">Del video</button><button id="tpS" onclick="modoPort(true)">Subir imagen</button></div><div class="port" id="port"><p>Cargando video…</p></div></div>';
 V=document.createElement("video");V.muted=true;V.playsInline=true;V.preload="auto";V.src=C.urls[0];
 V.addEventListener("loadeddata",function(){C.dur=V.duration||0;modoPort(!!C.portadaImg&&C.subida)},{once:true});
 V.addEventListener("error",function(){C.portada=false;$("#port").innerHTML='<p class="rojo">Tu navegador no pudo abrir este video (puede ser HEVC/.mov). Expórtalo como MP4 H.264, o sube una imagen de portada.</p><button class="btn" onclick="$(\'#fPort\').click()">Subir imagen de portada</button>'+dosVistas()},{once:true})}
function modoPort(subida){C.subida=subida;$("#tpV").classList.toggle("on",!subida);$("#tpS").classList.toggle("on",subida);var p=$("#port");
 if(subida){p.innerHTML='<h4>Imagen de portada</h4><p>Usa una imagen vertical 9:16 (1080×1920). En tu perfil se ve recortada a 3:4.</p><button class="btn" onclick="$(\'#fPort\').click()">Seleccionar de la computadora</button>'+dosVistas();if(C.portadaImg)dibujarPort(C.portadaImg);return}
 p.innerHTML='<h4>Elige un cuadro del video</h4><p>Desliza sobre la tira para escoger la portada del reel.</p><div class="cuadros" id="cuadros"><div class="marco" id="marco"><canvas id="cvM"></canvas></div><input type="range" id="rT" min="0" max="1000" value="'+Math.round(C.dur?C.t/C.dur*1000:0)+'"></div>'+dosVistas();
 tira();var r=$("#rT");r.addEventListener("input",function(){C.t=r.value/1000*C.dur;moverMarco();buscar(C.t)});moverMarco();buscar(C.t)}
function dosVistas(){return '<div class="dos"><figure><div class="r916"><canvas id="cv916"></canvas></div>Reel</figure><figure><div class="r34"><canvas id="cv34"></canvas></div>En tu perfil</figure></div>'}
function moverMarco(){var m=$("#marco"),c=$("#cuadros");if(!m)return;var w=c.clientWidth/10*1.15;m.style.width=w+"px";m.style.left=(C.dur?C.t/C.dur:0)*(c.clientWidth-w)+"px"}
function tira(){var c=$("#cuadros"),n=10,v2=document.createElement("video"),cvs=[],i=0;v2.muted=true;v2.preload="auto";v2.src=C.urls[0];
 for(var k=0;k<n;k++){var e=document.createElement("canvas");e.width=72;e.height=128;c.insertBefore(e,$("#marco"));cvs.push(e)}
 function otro(){if(i>=n||!document.body.contains(c))return;v2.currentTime=Math.min(C.dur-0.05,(i+0.5)*C.dur/n)}
 v2.addEventListener("seeked",function(){pintarEn(cvs[i],v2);i++;otro()});v2.addEventListener("loadeddata",otro,{once:true})}
function pintarEn(k,f){var x=k.getContext("2d"),sw=f.videoWidth||f.naturalWidth||f.width,sh=f.videoHeight||f.naturalHeight||f.height,r=k.width/k.height,cw=sw,ch=sh;
 if(!sw||!sh)return;if(sw/sh>r)cw=sh*r;else ch=sw/r;x.drawImage(f,(sw-cw)/2,(sh-ch)/2,cw,ch,0,0,k.width,k.height)}
var buscando=false,otraT=null;
function buscar(t){if(!V)return;if(buscando){otraT=t;return}buscando=true;
 V.addEventListener("seeked",function(){buscando=false;if(C&&!C.subida)dibujarPort(V);if(otraT!=null){var q=otraT;otraT=null;buscar(q)}},{once:true});
 V.currentTime=Math.min(Math.max(0.01,t),Math.max(0.01,C.dur-0.05))}
function dibujarPort(f){var g=$("#cvG");if(!g)return;var w=f.videoWidth||f.naturalWidth||f.width,h=f.videoHeight||f.naturalHeight||f.height;if(!w)return;
 g.width=w;g.height=h;g.getContext("2d").drawImage(f,0,0,w,h);
 [["#cv916",180,320],["#cv34",180,240],["#cvM",72,128]].forEach(function(a){var k=$(a[0]);if(k){k.width=a[1];k.height=a[2];pintarEn(k,g)}});C.portada=true}
$("#fPort").addEventListener("change",function(){var f=this.files[0];this.value="";if(!f||!C)return;var im=new Image();im.onload=function(){C.portadaImg=im;if(!C.subida)modoPort(true);else dibujarPort(im)};im.src=URL.createObjectURL(f);C.urls.push(im.src)});
function blobPortada(){return new Promise(function(ok){var g=$("#cvG");if(!g||!g.width)return ok(null);var k=g;
 if(g.width>1080){k=document.createElement("canvas");k.width=1080;k.height=Math.round(g.height*1080/g.width);k.getContext("2d").drawImage(g,0,0,k.width,k.height)}
 k.toBlob(function(b){C.portadaBlob=b;ok(b)},"image/jpeg",0.9)})}

/* paso 3: texto, colaboradores, fecha y hora en vueltas de 5 min (igual que el bot) */
function slotMin(){return Math.ceil((Date.now()+60e3)/SLOT)*SLOT}
function pasoDatos(){var prev=C.video?RUI(VID(C.urls[0],C.portadaUrl),C.desc,C.colabs):'<img src="'+C.urls[0]+'">';
 C.rec=JSON.parse(localStorage.getItem("colabsRec")||"[]");
 if(!C.cuando){var d=new Date();d.setHours(C.video?19:12,C.video?0:30,0,0);if(d.getTime()<slotMin()+PREP)d.setDate(d.getDate()+1);C.cuando=d.getTime()}
 $("#cCuerpo").innerHTML='<div class="lienzo"><div class="vista" id="vDat">'+prev+'</div></div>'+
 '<div class="lado"><div class="yo">'+AVA()+'<span id="yoN"></span></div>'+
 '<textarea class="desc" id="desc" maxlength="2200" placeholder="Escribe una descripción...">'+esc(C.desc||"")+'</textarea><div class="cont"><span id="nDesc">0</span>/2,200</div>'+
 '<div class="fila"><label for="colab">Invitar colaboradores <small style="color:var(--tx2);font-size:12px">hasta 3, solo Instagram</small></label><div class="bus"><input type="text" id="colab" placeholder="Buscar usuario" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="sugs" id="sugs" hidden></div></div><div class="colabs" id="colabs"></div></div>'+
 '<div class="fila"><div class="et">Fecha y hora</div><input type="date" id="dia"><div class="hora"><select id="hh" aria-label="Hora"></select><select id="mm" aria-label="Minutos"></select><select id="ap" aria-label="a. m. o p. m."><option value="am">a. m.</option><option value="pm">p. m.</option></select></div><div class="rapidas" id="rap"></div><div class="aviso" id="avH"></div></div>'+
 '<div class="fila"><div class="et">Compartir en</div>'+["instagram","facebook","tiktok"].map(function(r){var dis=false;
  var sub=r==="instagram"?"Con tus colaboradores":r==="facebook"?"Sin colaboradores (Meta no lo permite aquí)":(C.video?"Te aviso a la hora y lo subes tú":"Te aviso a la hora y lo subes tú en modo foto");
  return '<label class="red"><div>'+NOM[r]+"<small>"+sub+'</small></div><span class="sw"><input type="checkbox" data-r="'+r+'"'+(C.redes[r]&&!dis?" checked":"")+(dis?" disabled":"")+"><span></span></span></label>"}).join("")+"</div>"+
 '<div class="fila"><label for="titulo">Nombre (solo para ti)</label><input type="text" id="titulo" placeholder="Ej. Reel JM&amp;AN antes y después" value="'+esc(C.titulo||"")+'"></div>'+
 '<div class="estado" id="est"></div></div>';
 var ds=$("#desc");ds.addEventListener("input",function(){C.desc=ds.value;$("#nDesc").textContent=ds.value.length.toLocaleString("es-MX");var cp=$("#vDat .cap2");if(cp)cp.innerHTML=ruiCap(ds.value)});$("#nDesc").textContent=ds.value.length;
 $("#titulo").addEventListener("input",function(){C.titulo=this.value});
 [].forEach.call(document.querySelectorAll(".red input"),function(i){i.addEventListener("change",function(){C.redes[i.dataset.r]=i.checked;pintarHora()})});
 var ci=$("#colab");ci.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===","||e.key===" "){e.preventDefault();var on=$("#sugs .cta.on");agregarColab(on&&!$("#sugs").hidden?on.dataset.u:ci.value)}else if(e.key==="Escape"){$("#sugs").hidden=true;e.stopPropagation()}});
 ci.addEventListener("input",buscarColab);ci.addEventListener("focus",buscarColab);ci.addEventListener("blur",function(){setTimeout(function(){$("#sugs")&&($("#sugs").hidden=true)},150)});
 pintarColabs();
 var hh=$("#hh"),mm=$("#mm");for(var h=1;h<=12;h++)hh.add(new Option(h,h));for(var m=0;m<60;m+=5)mm.add(new Option(":"+dosD(m),m));
 ["dia","hh","mm","ap"].forEach(function(id){$("#"+id).addEventListener("change",leerHora)});
 ponerHora(C.cuando);
 if(!C.video&&C.files.length>1){C.sel=0;prevDatos();deslizar($("#vDat"),function(){if(C.sel>0){C.sel--;prevDatos()}},function(){if(C.sel<C.files.length-1){C.sel++;prevDatos()}})}}
function prevDatos(){var n=C.files.length,s='<img src="'+C.urls[C.sel]+'">';
 if(C.sel>0)s+='<button class="flecha i" onclick="C.sel--;prevDatos()"><svg class="ico"><use href="#i-izq"/></svg></button>';
 if(C.sel<n-1)s+='<button class="flecha d" onclick="C.sel++;prevDatos()"><svg class="ico"><use href="#i-der"/></svg></button>';
 s+='<div class="puntos">'+C.files.map(function(_,i){return "<i"+(i===C.sel?' class="on"':"")+"></i>"}).join("")+"</div>";$("#vDat").innerHTML=s}
var tBus=null,ultBus="";
function limpio(v){return String(v||"").trim().replace(/^@/,"").replace(/[^A-Za-z0-9._]/g,"").toLowerCase()}
function filaCta(u,extra){var c=CUENTAS[u]||{};return '<button class="cta" data-u="'+esc(u)+'" onmousedown="event.preventDefault();agregarColab(\''+esc(u)+'\')">'+FI(u)+"<span><b>"+esc(u)+"</b><small>"+esc(extra!=null?extra:[c.nombre,c.seguidores!=null?Number(c.seguidores).toLocaleString("es-MX")+" seguidores":""].filter(Boolean).join(" · "))+"</small></span></button>"}
function pintarSugs(v,buscando){var l=$("#sugs");if(!l)return;
 var rec=C.rec.filter(function(u){return C.colabs.indexOf(u)<0&&(!v||u.indexOf(v)===0)}).slice(0,5),h="";
 if(v&&rec.indexOf(v)<0&&C.colabs.indexOf(v)<0){var c=CUENTAS[v];
  h+=c&&c.encontrada?filaCta(v):c&&c.encontrada===false?filaCta(v,"No se ve su perfil (cuenta personal o no existe). Se invita igual si es pública."):buscando?'<div class="pend">Buscando @'+esc(v)+"…</div>":""}
 h+=rec.map(function(u){var c=CUENTAS[u];return filaCta(u,c&&c.encontrada===false?"Ya la usaste antes":null)}).join("");
 if(!v&&rec.length)h='<div class="pend">Recientes</div>'+h;
 l.innerHTML=h;l.hidden=!h;var f=l.querySelector(".cta");if(f)f.classList.add("on")}
function buscarColab(){var v=limpio($("#colab").value);pintarSugs(v,true);clearTimeout(tBus);
 if(!v||CUENTAS[v]&&CUENTAS[v].encontrada!=null)return pintarSugs(v);
 tBus=setTimeout(function(){ultBus=v;api("cuenta?u="+encodeURIComponent(v)).then(function(r){CUENTAS[v]=r;localStorage.setItem("cuentas",JSON.stringify(CUENTAS));if(ultBus===v&&limpio($("#colab").value)===v)pintarSugs(v)}).catch(function(){})},350)}
function agregarColab(v){v=limpio(v);$("#colab").value="";$("#sugs").hidden=true;if(!v)return;
 if(C.colabs.indexOf(v)<0){if(C.colabs.length>=3)return aviso("Máximo 3 colaboradores");C.colabs.push(v)}pintarColabs()}
function pintarColabs(){var s=C.colabs.map(function(c,i){return '<span class="ch">'+FI(c)+esc(c)+' <button title="Quitar" onclick="C.colabs.splice('+i+',1);pintarColabs()">×</button></span>'}).join("");
 s+=C.rec.filter(function(c){return C.colabs.indexOf(c)<0}).slice(0,4).map(function(c){return '<button class="ch sug" onclick="agregarColab(\''+esc(c)+'\')">+ @'+esc(c)+"</button>"}).join("");
 $("#colabs").innerHTML=s;$("#yoN").innerHTML=esc(PERFIL.username)+(C.colabs.length?" <small>y</small> "+C.colabs.map(esc).join(", "):"");var nm=$("#vDat .nm");if(nm)nm.innerHTML=ruiNom(C.colabs)}
function ymd(d){return d.getFullYear()+"-"+dosD(d.getMonth()+1)+"-"+dosD(d.getDate())}
function ponerHora(ms){var d=new Date(ms),h=d.getHours();$("#dia").value=ymd(d);$("#dia").min=ymd(new Date());
 $("#hh").value=h%12||12;$("#mm").value=d.getMinutes()-d.getMinutes()%5;$("#ap").value=h<12?"am":"pm";C.cuando=ms;pintarHora()}
function leerHora(){var p=$("#dia").value.split("-");if(p.length<3)return;var h=(+$("#hh").value)%12+($("#ap").value==="pm"?12:0);
 C.cuando=new Date(+p[0],p[1]-1,+p[2],h,+$("#mm").value,0,0).getTime();pintarHora()}
function pintarHora(){var hoy=new Date(),op=[];
 [[0,12,30],[0,19,0],[1,12,30],[1,19,0],[2,12,30]].forEach(function(o){var d=new Date(hoy);d.setDate(d.getDate()+o[0]);d.setHours(o[1],o[2],0,0);if(d.getTime()>=slotMin())op.push(d.getTime())});
 $("#rap").innerHTML=op.slice(0,3).map(function(ms){return '<button class="'+(ms===C.cuando?"on":"")+'" onclick="ponerHora('+ms+')">'+esc(fecha(ms,true))+"</button>"}).join("");
 var av=$("#avH");if(C.cuando<slotMin()){av.innerHTML='<span class="rojo">Esa hora ya pasó. Elige otra.</span>';return}
 var poco=C.cuando-Date.now()<PREP;
 av.innerHTML="Se publica <b>"+esc(fecha(C.cuando))+"</b>.<br>"+(C.redes.instagram?(poco?"Instagram: como falta poco, puede salir hasta 5 min después. ":"Instagram sale en punto: el bot lo deja listo 20 min antes. "):"")+(C.redes.facebook?"Facebook tarda 1–3 min en aparecer. ":"")+"Las horas van de 5 en 5 min porque el bot revisa cada 5 min."}
function programar(){var b=$("#bProg"),est=$("#est");
 var redes=Object.keys(C.redes).filter(function(r){return C.redes[r]});
 if(!redes.length)return aviso("Elige al menos una red");if(C.cuando<slotMin())return aviso("Esa hora ya pasó, elige otra");
 b.disabled=true;C.subiendo=true;var archivos=[],conPortada=C.video&&C.portada&&C.portadaBlob,total=C.files.length+(conPortada?1:0),hechos=0,portada=null;
 var barra=function(f){$("#prog").style.width=Math.round((hechos+f)/total*100)+"%"};
 var cadena=Promise.resolve();
 C.files.forEach(function(f0,i){cadena=cadena.then(function(){est.textContent="Subiendo "+(C.video?"video":"foto "+(i+1)+" de "+C.files.length)+"…";return/^image\//.test(f0.type)?aJpeg(f0):f0})
  .then(function(f){return subir(f,f.type||"application/octet-stream",barra).then(function(k){archivos.push({clave:k,tipo:f.type,nombre:f0.name});hechos++})})});
 if(conPortada)cadena=cadena.then(function(){est.textContent="Subiendo portada…";return subir(C.portadaBlob,"image/jpeg",barra).then(function(k){portada={clave:k,tipo:"image/jpeg"};hechos++})});
 cadena.then(function(){est.textContent="Guardando…";return api("crear",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({titulo:C.titulo||"",descripcion:C.desc||"",colaboradores:C.colabs,cuando:C.cuando,redes:redes,archivos:archivos,portada:portada})})})
 .then(function(){localStorage.setItem("colabsRec",JSON.stringify(C.colabs.concat(C.rec.filter(function(c){return C.colabs.indexOf(c)<0})).slice(0,6)));
  var cu=C.cuando;C.subiendo=false;cerrarCrear(true);$("#prog").style.width="0";verTab("prog");cargar();aviso("Programada: "+fecha(cu))})
 .catch(function(e){C.subiendo=false;b.disabled=false;$("#prog").style.width="0";est.innerHTML='<span class="rojo">'+esc(e.message)+"</span>"})}
// Instagram solo acepta JPEG: las imágenes se convierten aquí
function aJpeg(f){if(f.type==="image/jpeg")return Promise.resolve(f);return createImageBitmap(f).then(function(img){var c=document.createElement("canvas");c.width=img.width;c.height=img.height;
 var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);
 return new Promise(function(r){c.toBlob(function(b){r(new File([b],f.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"}))},"image/jpeg",0.93)})})}
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;if(!$("#vHoja").hidden)cerrar("vHoja");else if(!$("#vDet").hidden)cerrar("vDet");else if(!$("#vCrear").hidden)cerrarCrear()});
window.addEventListener("resize",moverMarco);
mostrar(!!CLAVE);setInterval(function(){if(!$("#app").hidden&&!document.hidden&&$("#vCrear").hidden&&$("#vDet").hidden)cargar()},120000);
</script></body></html>`;
