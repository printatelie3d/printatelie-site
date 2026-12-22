/* Print Ateliê: catálogo, pedido e envio pelo WhatsApp. Os produtos ficam em produtos.js */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const real = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const zap = m => "https://wa.me/" + window.WHATSAPP + "?text=" + encodeURIComponent(m);
const semAcento = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// Trocar a versão aqui e nos links do index.html quando mudar foto, estilo ou lista de produtos.
const V = "?v=2112";
const foto = n => "fotos/" + n + ".webp" + V;
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Natal aparece só de 1/10 a 25/12 */
const hoje = new Date(), md = (hoje.getMonth() + 1) * 100 + hoje.getDate();
const noPeriodo = p => p.temporada !== "natal" || (md >= 1001 && md <= 1225);
const P = window.PRODUTOS.filter(noPeriodo);
const C = window.CATEGORIAS.filter(c => P.some(p => p.cat === c.id));
const nomeCat = id => (C.find(c => c.id === id) || {}).nome || "";
const menor = p => p.opcoes ? Math.min(...p.opcoes.map(o => o.preco)) : p.preco;
const preco = p => menor(p) == null ? '<p class="preco cons">Sob consulta</p>'
  : '<p class="preco">' + (p.aPartir || p.opcoes ? "<small>a partir de</small> " : "") + real(menor(p)) + "</p>";

$$("[data-zap]").forEach(a => { a.href = zap(a.dataset.zap); a.target = "_blank"; a.rel = "noopener"; });
$("#ano").textContent = hoje.getFullYear();
$("#aviso").hidden = hoje > new Date(2027, 0, 3, 23, 59);

/* menu do celular */
const topo = $("#topo"), btMenu = $("#bt-menu");
const menu = v => { topo.classList.toggle("aberto", v); btMenu.setAttribute("aria-expanded", v); btMenu.setAttribute("aria-label", v ? "Fechar menu" : "Abrir menu"); };
btMenu.onclick = () => menu(!topo.classList.contains("aberto"));
$("#menu").onclick = e => e.target.closest("a") && menu(false);

/* catálogo */
let cat = "", termo = "", tudo = false;
const LIMITE = 12;
$("#cats").innerHTML = '<button type="button" class="todos" data-c="" aria-pressed="true"><span><i></i><i></i><i></i></span>Tudo</button>' +
  C.map(c => `<button type="button" data-c="${c.id}" aria-pressed="false"><span style="background-image:url(${foto(c.foto)})"></span>${esc(c.nome)}</button>`).join("");
const cartao = p => `<article class="peca" data-id="${p.id}"><div class="foto">${p.selo ? `<span class="selo">${esc(p.selo)}</span>` : ""}<img src="${foto(p.fotos[0])}" alt="${esc(p.nome)}" width="800" height="1000" loading="lazy">${p.video && !calmo ? `<video data-src="videos/${p.video}.mp4${V}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ""}</div><h3><button type="button">${esc(p.nome)}</button></h3>${preco(p)}</article>`;
const olho = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: dentro }) => {
  if (dentro) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add("toca")).catch(() => {}); } else v.pause();
}), { threshold: .6 }) : null;
function lista() {
  const t = semAcento(termo.trim());
  const L = P.filter(p => (!cat || p.cat === cat) && (!t || semAcento([p.nome, p.desc, nomeCat(p.cat)].join(" ")).includes(t)));
  const corta = !cat && !t && !tudo && L.length > LIMITE;
  $("#grade").innerHTML = (corta ? L.slice(0, LIMITE) : L).map(cartao).join("");
  $("#nada").hidden = L.length > 0;
  $("#mais").hidden = !corta; $("#mais").textContent = "Mostrar os " + L.length + " produtos";
  $$("#cats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat));
  if (olho) $$(".peca video").forEach(v => olho.observe(v));
}
$("#cats").onclick = e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.c; termo = $("#busca").value = ""; lista(); } };
$("#busca").oninput = e => { termo = e.target.value; cat = ""; lista(); };
$("#mais").onclick = () => { tudo = true; lista(); $$(".peca h3 button")[LIMITE]?.focus(); };
$("#grade").onclick = e => { const a = e.target.closest(".peca"); if (a) abre(a.dataset.id); };

/* trabalhos para clientes */
$("#trabalhos").innerHTML = window.TRABALHOS.map(t => `<figure><img src="${foto(t.foto)}" width="800" height="1000" loading="lazy" alt="${esc(t.feito)}"><figcaption><b>${esc(t.cliente)}</b><span>${esc(t.feito)}</span></figcaption></figure>`).join("");

/* ficha do produto */
const folha = $("#produto");
const CAMPOS = { nome: ["Nome para gravar", "Ex.: Maria"], cor: ["Cor", "Ex.: azul com branco"], logo: ["Nome da empresa ou frase", "A logo você manda na conversa"] };
const qtdHtml = (n, id) => `<div class="qtd"><button type="button" data-d="-1" aria-label="Diminuir">−</button><input ${id ? `id="${id}"` : ""} type="number" inputmode="numeric" min="1" max="999" value="${n}" aria-label="Quantidade"><button type="button" data-d="1" aria-label="Aumentar">+</button></div>`;
const numero = v => Math.min(999, Math.max(1, parseInt(v, 10) || 1));
function abre(id) {
  const p = P.find(x => x.id === id); if (!p) return;
  const midias = p.fotos.map(f => `<img src="${foto(f)}" alt="${esc(p.nome)}">`);
  if (p.video) midias.push(`<video src="videos/${p.video}.mp4${V}" muted loop playsinline controls preload="metadata" aria-label="Vídeo: ${esc(p.nome)}"></video>`);
  folha.innerHTML = `<form method="dialog"><button class="fecha">Fechar</button></form><div class="dentro">
    <div class="galeria"><div class="rolo" tabindex="0" aria-label="Fotos">${midias.join("")}</div>${midias.length > 1 ? `<div class="minis">${p.fotos.map((f, i) => `<button type="button" style="background-image:url(${foto(f)})" aria-label="Foto ${i + 1}" aria-current="${!i}"></button>`).join("")}${p.video ? '<button type="button" style="background:#1E2230;color:#fff;font-size:13px;font-weight:600" aria-label="Vídeo" aria-current="false">Vídeo</button>' : ""}</div>` : ""}</div>
    <form class="ficha" id="ficha"><h2 id="p-nome">${esc(p.nome)}</h2><div id="p-preco">${preco(p)}</div><p>${esc(p.desc)}</p>
    ${p.opcoes ? `<fieldset class="ops"><legend>Tamanho</legend>${p.opcoes.map((o, i) => `<label><input type="radio" name="op" value="${i}" ${i ? "" : "checked"}>${esc(o.nome)}, ${real(o.preco)}</label>`).join("")}</fieldset>` : ""}
    ${(p.campos || []).map(c => `<label>${CAMPOS[c][0]}<input type="text" name="${c}" maxlength="80" placeholder="${CAMPOS[c][1]}" autocomplete="off"></label>`).join("")}
    <div class="leva">${qtdHtml(1, "p-qtd")}<button class="bt cheio">Adicionar ao pedido</button></div></form></div>`;
  const rolo = folha.querySelector(".rolo"), ms = [...folha.querySelectorAll(".minis button")];
  ms.forEach((b, i) => b.onclick = () => rolo.scrollTo({ left: rolo.clientWidth * i, behavior: calmo ? "auto" : "smooth" }));
  rolo.onscroll = () => { const i = Math.round(rolo.scrollLeft / rolo.clientWidth); ms.forEach((b, j) => b.setAttribute("aria-current", j === i)); };
  rolo.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); rolo.scrollBy({ left: d * rolo.clientWidth }); } };
  const f = folha.querySelector("#ficha");
  f.onclick = e => { const b = e.target.closest("[data-d]"); if (b) { const q = f.querySelector("#p-qtd"); q.value = numero(+q.value + +b.dataset.d); } };
  f.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(f), op = p.opcoes ? p.opcoes[+d.get("op")] : null;
    const it = { id: p.id, op: op ? op.nome : "", q: numero(f.querySelector("#p-qtd").value) };
    (p.campos || []).forEach(c => it[c] = (d.get(c) || "").trim());
    const igual = itens.find(x => ["id", "op", "nome", "cor", "logo"].every(k => (x[k] || "") === (it[k] || "")));
    igual ? igual.q = numero(igual.q + it.q) : itens.push(it);
    salva(); folha.close(); torrada(p.nome + " foi para o pedido");
  };
  folha.showModal(); document.body.style.overflow = "hidden";
}

/* pedido */
const gaveta = $("#pedido"), CHAVE = "printatelie-pedido";
let itens = [];
try { itens = (JSON.parse(localStorage.getItem(CHAVE)) || []).filter(i => P.some(p => p.id === i.id)); } catch (e) { itens = []; }
const doItem = i => { const p = P.find(x => x.id === i.id), o = p.opcoes && (p.opcoes.find(x => x.nome === i.op) || p.opcoes[0]); return { p, v: o ? o.preco : p.preco }; };
const detalhes = i => [i.op, i.nome && "Nome: " + i.nome, i.cor && "Cor: " + i.cor, i.logo && "Marca ou frase: " + i.logo].filter(Boolean);
function salva() { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) {} mostra(); }
function mostra() {
  const n = itens.reduce((s, i) => s + i.q, 0);
  $("#conta").hidden = $("#flutua").hidden = !n; $("#conta").textContent = n; $("#flutua b").textContent = "(" + n + ")";
  $("#fecho").hidden = !n;
  $("#itens").innerHTML = n ? itens.map((i, k) => { const { p, v } = doItem(i); return `<div class="item" data-k="${k}"><img src="${foto(p.fotos[0])}" alt="" width="72" height="90"><div><b>${esc(p.nome)}</b>${detalhes(i).map(d => `<p>${esc(d)}</p>`).join("")}</div><span class="v">${v == null ? "Sob consulta" : real(v * i.q)}</span><div class="baixo">${qtdHtml(i.q)}<button type="button" class="tira-item">Remover</button></div></div>`; }).join("")
    : '<div class="vazio"><p>Seu pedido está vazio. Escolha uma peça no catálogo para começar.</p><button type="button" class="bt escuro" data-ver>Ver catálogo</button></div>';
  let soma = 0, aConsultar = 0, aPartir = false;
  itens.forEach(i => { const { p, v } = doItem(i); v == null ? aConsultar++ : soma += v * i.q; if (p.aPartir) aPartir = true; });
  $("#total").textContent = soma ? real(soma) : "Sob consulta";
  $("#obs-total").textContent = [aConsultar && soma ? (aConsultar === 1 ? "1 item sob consulta não entrou na soma." : aConsultar + " itens sob consulta não entraram na soma.") : "", aPartir ? "Peça com a sua marca tem o preço final confirmado depois de vermos a logo." : "", "O frete é calculado na conversa."].filter(Boolean).join(" ");
  mensagem();
}
function mensagem() {
  const L = itens.map((i, k) => { const { p, v } = doItem(i); return `${k + 1}) ${i.q}x ${p.nome}` + (v == null ? " (sob consulta)" : ` (${p.aPartir ? "a partir de " : ""}${real(v)} cada)`) + detalhes(i).map(d => "\n   " + d).join(""); });
  const nome = $("#c-nome").value.trim(), cid = $("#c-cidade").value.trim();
  $("#enviar").href = zap(["Olá! Montei este pedido no site:", "", ...L, "", "Total estimado: " + $("#total").textContent + " + frete", nome && "Nome: " + nome, cid && "Cidade ou CEP: " + cid].filter(x => x !== "" || true).filter(x => x !== undefined && x !== false).join("\n").replace(/\n{3,}/g, "\n\n").trim());
}
["#c-nome", "#c-cidade"].forEach(s => $(s).oninput = mensagem);
$("#itens").onclick = e => {
  if (e.target.closest("[data-ver]")) { gaveta.close(); $("#catalogo").scrollIntoView(); return; }
  const k = e.target.closest(".item")?.dataset.k; if (k === undefined) return;
  const b = e.target.closest("[data-d]");
  if (b) { itens[k].q = numero(itens[k].q + +b.dataset.d); salva(); $(`.item[data-k="${k}"] [data-d="${b.dataset.d}"]`)?.focus(); }
  if (e.target.closest(".tira-item")) { itens.splice(k, 1); salva(); }
};
$("#itens").onchange = e => { const k = e.target.closest(".item")?.dataset.k; if (k !== undefined) { itens[k].q = numero(e.target.value); salva(); } };
const abrePedido = () => { menu(false); mostra(); gaveta.showModal(); document.body.style.overflow = "hidden"; };
$("#abre-pedido").onclick = $("#flutua").onclick = abrePedido;
[folha, gaveta].forEach(d => { d.onclose = () => { document.body.style.overflow = ""; d.querySelectorAll("video").forEach(v => v.pause()); }; d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

let relogio;
function torrada(t) { const x = $("#torrada"); x.textContent = t; x.classList.add("on"); clearTimeout(relogio); relogio = setTimeout(() => x.classList.remove("on"), 2600); }

/* dados para o Google */
const ld = document.createElement("script"); ld.type = "application/ld+json";
ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: P.filter(p => menor(p) != null).map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: p.nome, description: p.desc, image: "https://printatelie.com.br/" + foto(p.fotos[0]), brand: { "@type": "Brand", name: "Print Ateliê" }, offers: { "@type": "Offer", priceCurrency: "BRL", price: menor(p).toFixed(2), availability: "https://schema.org/MadeToOrder", url: "https://printatelie.com.br/#catalogo" } } })) });
document.head.append(ld);

lista(); mostra();
}
