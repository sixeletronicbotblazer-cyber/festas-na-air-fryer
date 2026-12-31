import { useEffect } from 'react';
const BASICO = 'https://pay.cakto.com.br/ba9ugcf';
const COMPLETO = 'https://pay.cakto.com.br/nned6ar_1416182';
const css = '*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#fff8ef;color:#21312a}.wrap{max-width:720px;margin:0 auto;padding:28px 20px 48px;text-align:center}.brand{font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#d96c27;font-size:13px}h1{font-size:clamp(30px,7vw,46px);line-height:1.12;margin:16px 0 12px}.sub{font-size:18px;line-height:1.5;color:#4b5a52;margin:0 auto 22px;max-width:560px}.hero{width:100%;border-radius:20px;display:block;aspect-ratio:4/3;object-fit:cover}.cta{display:block;background:#1f9d55;color:#fff;text-decoration:none;font-weight:800;font-size:18px;padding:17px 20px;border-radius:14px;margin:18px 0 8px}.small{font-size:13px;color:#6b7a71}section{margin-top:38px;text-align:left}h2{font-size:26px;text-align:center;margin:0 0 16px}.list{list-style:none;padding:0;margin:0;display:grid;gap:12px}.list li{background:#fff;border:1px solid #f0e2cf;border-radius:14px;padding:15px 17px;font-size:16px}.plans{display:grid;gap:16px}.plan{background:#fff;border:2px solid #ead9c2;border-radius:20px;padding:22px;text-align:center}.plan.hot{border-color:#1f9d55;box-shadow:0 10px 30px rgba(31,157,85,.16)}.tag{display:inline-block;background:#e8f7ee;color:#147a3f;font-weight:800;font-size:12px;padding:5px 10px;border-radius:999px;text-transform:uppercase}.price{font-size:40px;font-weight:900;margin:10px 0}.plan ul{list-style:none;padding:0;margin:14px 0;line-height:1.9;color:#4b5a52}.guarantee{background:#fff;border:1px solid #f0e2cf;border-radius:20px;padding:24px;text-align:center;line-height:1.6}details{background:#fff;border:1px solid #f0e2cf;border-radius:14px;padding:16px 18px;margin-bottom:10px}summary{font-weight:800;cursor:pointer}details p{color:#4b5a52;line-height:1.55}footer{margin-top:36px;font-size:12px;color:#8a968f;text-align:center;line-height:1.6}@media(min-width:640px){.plans{grid-template-columns:1fr 1fr}}';
export default function App() {
useEffect(() => { document.title = 'Air Fryer de Verão | Mesa de Casa'; }, []);
return (<main className="wrap"><style>{css}</style>
<div className="brand">Mesa de Casa · Air Fryer de Verão</div>
<h1>Volte à rotina com sua air fryer, sem viver de salada.</h1>
<p className="sub">150 receitas leves, saborosas e prontas em até 15 minutos para variar seu cardápio neste verão.</p>
<img className="hero" src="/assets/previa-abacaxi.webp" alt="Prato leve e colorido preparado na air fryer" />
<a className="cta" href="#planos">Quero ver os planos</a>
<div className="small">Acesso digital imediato · Pagamento único · 7 dias de garantia</div>
<section><h2>Mais variedade. Menos tempo na cozinha.</h2><ul className="list"><li>✓ 150 receitas leves e saborosas para air fryer</li><li>✓ Preparos em até 15 minutos</li><li>✓ Ingredientes simples do dia a dia</li><li>✓ Acesso digital imediato e vitalício</li></ul></section>
<section id="planos"><h2>Escolha seu plano</h2><div className="plans">
<div className="plan"><h3>Plano Básico</h3><div className="price">R$ 14,90</div><div className="small">Pagamento único</div><ul><li>150 receitas leves para air fryer</li><li>Preparos em até 15 minutos</li><li>Acesso imediato e vitalício</li></ul><a className="cta" href={BASICO}>Quero o Plano Básico</a></div>
<div className="plan hot"><span className="tag">Melhor custo-benefício</span><h3>Plano Completo</h3><div className="price">R$ 19,90</div><div className="small">Pagamento único</div><ul><li>150 receitas leves para air fryer</li><li>Preparos em até 15 minutos</li><li>Acesso imediato e vitalício</li><li><strong>+ 4 bônus exclusivos</strong></li><li>Materiais complementares para organizar sua rotina na cozinha</li></ul><a className="cta" href={COMPLETO}>Quero o Plano Completo</a><div className="small">Leve os 4 bônus por apenas R$ 5 a mais.</div></div>
</div></section>
<section><div className="guarantee"><h2>7 dias de garantia</h2><p>Conheça o material com tranquilidade. Se não for para você, solicite seu reembolso dentro de 7 dias.</p></div></section>
<section><h2>Perguntas frequentes</h2>
<details><summary>As receitas são difíceis de preparar?</summary><p>Não. São receitas práticas, pensadas para facilitar sua rotina na cozinha.</p></details>
<details><summary>Preciso de um modelo específico de air fryer?</summary><p>Não. Basta adaptar as porções e os preparos à capacidade e às características do seu aparelho.</p></details>
<details><summary>Como recebo as receitas?</summary><p>O acesso é digital e liberado após a confirmação do pagamento.</p></details>
<details><summary>Preciso pagar alguma mensalidade?</summary><p>Não. O pagamento é único e o acesso é vitalício.</p></details></section>
<footer>Mesa de Casa · Air Fryer de Verão<br />Este produto não promete resultados de saúde ou emagrecimento.</footer>
</main>);
}
