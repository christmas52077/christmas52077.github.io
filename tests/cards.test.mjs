import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../cards/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const prefix = 'poju:cards:1:';

// 运行页面脚本和实际按钮事件。只模拟渲染、计时器和可注入故障的本地存储。
function mount(failure = '') {
  const noop = () => {};
  const node = () => ({
    classList: { toggle: noop }, style: { removeProperty: noop },
    addEventListener: noop, setAttribute: noop, removeAttribute: noop,
    replaceChildren: noop, add: noop, querySelector: node, dataset: {}
  });
  const elements = new Map();
  function el(id) {
    if (!elements.has(id)) elements.set(id, node());
    return elements.get(id);
  }
  const grades = [1,2,3,4].map(grade => ({ ...node(), dataset: { grade } }));
  const filters = ['all','due','stuck'].map(filter => ({ ...node(), dataset: { filter } }));
  const data = new Map();
  const storage = {
    failure,
    getItem: key => data.get(key) ?? null,
    setItem(key, value) {
      if (this.failure === 'quota') throw new Error('QuotaExceededError');
      if (this.failure !== 'noop') data.set(key, value);
    },
    removeItem: key => data.delete(key)
  };
  const document = {
    getElementById: el, addEventListener: noop, createElement: node,
    querySelectorAll: selector => selector === '.grade' ? grades : filters
  };
  vm.runInNewContext(script, {
    window: { localStorage: storage, addEventListener: noop }, document,
    performance, Option: function() {}, getComputedStyle: () => ({fontSize:'20px'}),
    setInterval: noop, clearInterval: noop, matchMedia: () => ({matches:false})
  });
  const flip = () => el('card').onclick({ target: { closest: () => null } });
  const rate = grade => grades[grade-1].onclick();
  const saved = () => JSON.parse(storage.getItem(prefix+'demo'));
  return { el, grades, filters, storage, flip, rate, saved };
}

test('保存失败保留答案面和所有轮次，恢复后只提交重试的评分', () => {
  const { el, grades, filters, storage, flip, rate, saved } = mount();
  filters[1].onclick(); // 今日到期与全部卡片都含当前卡
  const before = saved(), first = el('zh').textContent;
  flip();
  storage.failure = 'quota';
  for (const grade of [1,2,3,4]) {
    rate(grade);
    assert.equal(el('zh').textContent, first);
    assert.equal(el('answer').hidden, false);
    assert.ok(grades.every(b => !b.disabled));
    assert.equal(el('storageAlert').hidden, false);
    assert.deepEqual(saved(), before);
  }
  storage.failure = '';
  rate(3);
  assert.equal(el('storageAlert').hidden, true);
  assert.notEqual(el('zh').textContent, first);
  assert.equal(el('answer').hidden, true);
  assert.deepEqual(saved().records.filter(Boolean), [{grade:3,gap:1,day:before.day}]);
  for (const r of saved().rounds) {
    assert.deepEqual(r.queue, [1,2,3,4,5,6,7,8,9,0]);
    assert.deepEqual(r.checks, [0]);
    assert.deepEqual(r.passed, []);
    assert.deepEqual(r.easy, []);
  }
});

test('首次写入异常或静默丢弃时不自动切到临时练习，可原卡重试', () => {
  for (const failure of ['quota','noop']) {
    const { el, storage, flip, rate, saved } = mount(failure);
    flip();
    rate(4);
    assert.equal(el('answer').hidden, false);
    assert.equal(saved(), null);
    storage.failure = '';
    rate(4);
    assert.deepEqual(saved().rounds[0].easy, [0]);
    assert.equal(saved().rounds[0].queue[0], 1);
  }
});

test('其他标签页修改进度时不覆盖、不跳卡，切换筛选也不会带入失败的评分', () => {
  const { el, filters, storage, flip, rate, saved } = mount();
  const original = storage.getItem(prefix+'demo');
  const changed = { ...saved(), lesson:'L02' };
  flip();
  storage.setItem(prefix+'demo', JSON.stringify(changed));
  rate(1);
  assert.match(el('storageAlert').textContent, /标签页/);
  assert.equal(el('answer').hidden, false);
  assert.deepEqual(saved(), changed);
  storage.setItem(prefix+'demo', original);
  filters[1].onclick();
  assert.deepEqual(saved().records, JSON.parse(original).records);
  assert.deepEqual(saved().rounds[0], JSON.parse(original).rounds[0]);
});

test('最后一张保存失败不结算，重新开轮保存失败也保留已完成状态', () => {
  const { el, storage, flip, rate, saved } = mount();
  for (let n = saved().rounds[0].queue.length; n > 1; --n) {
    flip();
    rate(4);
  }
  flip();
  storage.failure = 'quota';
  rate(4);
  assert.equal(el('finish').hidden, true);
  assert.equal(el('answer').hidden, false);
  assert.equal(saved().rounds[0].queue.length, 1);
  storage.failure = '';
  rate(4);
  assert.equal(el('finish').hidden, false);
  storage.failure = 'quota';
  el('again').onclick();
  assert.equal(el('finish').hidden, false);
  assert.equal(saved().rounds[0].queue.length, 0);
  storage.failure = '';
  el('again').onclick();
  assert.equal(el('finish').hidden, true);
  assert.equal(saved().rounds[0].queue.length, saved().records.length);
});
