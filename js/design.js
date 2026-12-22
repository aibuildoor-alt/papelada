/* Design A, "A Senha" (the ticket): page layouts */
window.DESIGN={
home(H){const {esc,t,x,C}=H,first=H.byId(H.routeIds()[0]);return `
<section class="hero wrap"><div><h1>${esc(t('h1'))}</h1><p class="lede">${esc(t('lede'))}</p>${H.search()}</div>
<div class="machine"><nav class="machine__body" aria-label="${esc(x('common'))}"><p class="screen">${esc(x('common'))}</p><div class="keys">${H.quick().map(g=>`<a href="#${g.id}">${esc(C(g).nav)}</a>`).join('')}</div><div class="slot"></div></nav>
<div class="slip"><a href="#${first.id}"><b aria-hidden="true">1</b><small>${esc(x('first'))}</small><strong>${esc(C(first).nav)}</strong></a></div></div></section>
<section class="sec sec--paper" id="order"><div class="wrap sec__in"><h2>${esc(t('routeH'))}</h2><p>${esc(t('routeP'))}</p>${H.picker()}${H.routeBox()}</div></section>
<section class="sec wrap" id="cats"><h2>${esc(x('subj'))}</h2>${H.cats()}</section>
<section class="sec sec--paper" id="deadlines"><div class="wrap sec__in"><h2>${esc(t('dlH'))}</h2>${H.deadlines()}</div></section>`},
guide(H,g,c){const {esc,t}=H;return `<div class="wrap">${H.crumbs(g)}
<header class="ticket"><div class="ticket__main"><span class="ptname" lang="pt">${esc(g.name)}</span><h1>${esc(c.title)}</h1><p class="lede">${esc(c.lede)}</p>${H.official(g)}</div><dl class="stub">${H.facts(c)}</dl></header>
<div class="cols"><section class="bring"><h2>${esc(t('bring'))}</h2>${H.docs(g,c)}</section>
<div class="does">${H.warn(c)}<h2>${esc(t('how'))}</h2>${H.steps(c)}${H.say(g)}${H.online(c)}${H.tips(c)}${H.source(g)}</div></div></div>`}};
