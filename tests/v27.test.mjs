import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = read('index.html');
const graph = JSON.parse(html.split('application/ld+json">')[1].split('</script>')[0])['@graph'];
const find = type => graph.find(n => n['@type'] === type);
const products = graph.filter(n => n['@type'] === 'Product');
const home = 'https://christmas52077.com/';

test('首页购买区说明交付内容和语音范围，两处隐私说明均覆盖回译闪卡', () => {
  const summary = html.slice(html.indexOf('id="buy-gumroad-btn"'), html.indexOf('id="pack-policy-details"'));
  assert.ok(summary.includes('你购买的是可导入的 CSV 和可打印的 PDF，不附预制 MP3；免费内置词书含 5 国 6 种 AI 音色，导入词包使用当前设备西语朗读（拉美实战 478 条 = 358 条基础 + 赠 120 条）'));
  for (const page of [html.slice(html.indexOf('id="privacy"')), read('legal/index.html')]) {
    assert.ok(page.includes('回译闪卡（/cards/）的自定义原句、进度与队列仅存本机浏览器'));
    assert.ok(page.includes('这些闪卡数据不会自动随表单或访问统计上传'));
    assert.ok(page.includes('Web3Forms') && page.includes('访问统计与基础访问日志'));
  }
});

test('V2.7 品牌实体、创始人和四个公开平台相互关联', () => {
  const org = find('Organization');
  assert.equal(find('WebSite').publisher['@id'], org['@id']);
  assert.equal(org.founder['@id'], find('Person')['@id']);
  assert.deepEqual(org.sameAs.map(u=>new URL(u).hostname),
    ['x.com','www.youtube.com','christmas52077.gumroad.com','afdian.com']);
});

test('V2.7 五款数字商品的真实封面、品牌和交付方式，无虚构评分', () => {
  assert.equal(products.length,5);
  for (const p of products) {
    assert.equal(p.brand['@id'],find('Organization')['@id']);
    assert.match(p.description,/数字下载，无实物寄送/);
    assert.match(p.image,/^https:\/\/(public-files\.gumroad\.com\/\w+|christmas52077\.com\/assets\/trial50-preview\.png)$/);
  }
  assert.doesNotMatch(JSON.stringify(graph),/"(aggregateRating|review|reviewRating)"/i);
  const image = readFileSync(new URL('../assets/trial50-preview.png', import.meta.url));
  assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],[1200,630]);
});

test('V2.7 三个报价各自匹配可见按钮的选项与落地页', () => {
  const urls = [...html.matchAll(/href="(https:\/\/christmas52077\.gumroad\.com\/l\/wvvxw\?[^"]*pack_modal[^"]*)"/g)]
    .map(m=>new URL(m[1].replaceAll('&amp;','&')));
  assert.equal(urls.length,3);
  urls.forEach((button,i)=>{
    const p=products[i], url=new URL(p.offers.url);
    assert.equal(p.url,p.offers.url);
    assert.equal(url.origin+url.pathname,button.origin+button.pathname);
    assert.ok(url.searchParams.has('variant'));
    assert.equal(url.searchParams.get('variant'),button.searchParams.get('variant'));
  });
});

test('V2.7 四项推广保留原名、原链接与 sponsored noopener', () => {
  const links = [...html.matchAll(/<a href="([^"]+)" rel="sponsored noopener"[^>]*>([^<]+)<\/a>/g)];
  const refs = [
    ['Typefully','https://typefully.com/?via=christmas52077'],
    ['沉浸式翻译','https://immersivetranslate.com/zh-Hans/?via=christmas52077'],
    ['italki','https://www.italki.com/affshare?ref=af26039816'],
    ['ZeroSTUDY','https://tolt.link/burro']
  ];
  assert.equal(links.length,refs.length);
  for(const [name,url] of refs) assert.ok(links.some(([,href,label])=>href===url && label.includes(name)));
});

test('V2.7 六页 canonical、分享图、暖色与共读入口', () => {
  const locs = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(locs).size,6);
  for (const loc of locs) {
    assert.ok(loc.startsWith(home));
    const page = read(loc.slice(home.length)+'index.html');
    assert.ok(page.includes('rel="canonical" href="'+loc+'"'));
    for (const key of ['og:image','twitter:image']) assert.ok(page.includes('"'+key+'" content="'+home+'og.png"'));
    assert.match(page,/<meta name="theme-color" content="#F6F2E9">/);
    assert.doesNotMatch(page,/绝对安全|多邻国|\b(?:Anki|TypeWords|Duolingo)\b/i);
  }
  assert.match(html,/id="read22"[\s\S]*?href="https:\/\/es\.christmas52077\.com\/read22\/"/);
  assert.match(html,/静态示例 · 练习请用下方入口/);
  assert.doesNotMatch(read('kb/knowledge.md')+read('functions/_kb.js'),/永久链接|多邻国|\b(?:Anki|TypeWords|Duolingo)\b/i);
});
