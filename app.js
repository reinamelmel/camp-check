
const DEFAULT_DATA = {"夏用": {"テント・設営": ["ワンポールテント", "ポール", "ふたまた", "天窓テント", "ワークマンカーサイドテント", "ペグケース", "テント（大）", "ポール×2", "テントマット×2", "レジャーマット"], "寝具": ["枕", "シュラフ×2", "マット×2", "エアマット", "エアポンプ", "ポンプの口", "寝るズボン"], "衣類・身支度": ["着替え", "パーカー", "パンツ", "ブラ", "下着", "夜用タンクトップ", "化粧品", "基礎化粧品", "クレンジング", "デオドラント", "日焼け止め", "タオル", "歯ブラシ", "暖冷服"], "調理・火器": ["なべ", "ガス缶", "ガスバーナー", "焚き火台", "焚き火セット", "薪入れ", "炭", "木炭", "チャッカマン", "着火材", "シェラカップ＆リッド", "ケトル水筒", "テーブル", "網", "調味料", "キッチンペーパー", "火消し壺"], "飲食・保冷": ["水", "クーラーボックス", "保冷剤", "おやつ"], "家具": ["リクライニングチェア", "グラウンドチェア", "座椅子チェア"], "電源・照明": ["ランタン", "モバイルバッテリー", "ケーブル", "充電器", "自転車ライト", "パソコン"], "暑さ・虫対策": ["扇風機（大）", "扇風機（首掛け）", "扇風機（手持ち）", "虫よけ"], "健康・安全": ["薬", "ゾルピデム", "ファーストエイドキット"]}, "冬用": {"テント・設営": ["ワンポールテント", "ポール", "ふたまた", "テント（大）", "ポール×2", "ペグケース", "テントマット×2"], "寝具": ["枕", "シュラフ×2", "マット×2", "エアマット", "エアポンプ", "ポンプの口", "寝るズボン", "あったか靴下"], "衣類・身支度": ["着替え（焚き火OKな綿）", "パーカー", "パンツ", "ブラ", "下着", "夜用タンクトップ", "化粧品", "基礎化粧品", "クレンジング", "デオドラント", "日焼け止め", "タオル", "歯ブラシ", "暖冷服"], "調理・火器": ["なべ", "ガス缶", "ガスバーナー", "焚き火台", "焚き火セット", "薪入れ", "薪", "炭", "木炭", "チャッカマン", "着火材", "シェラカップ＆リッド", "ケトル水筒", "テーブル", "網", "調味料", "キッチンペーパー", "火消し壺", "薪ストーブ", "薪ストーブ用煙突"], "飲食・保冷": ["水", "クーラーボックス", "保冷剤", "おやつ"], "家具": ["リクライニングチェア", "グラウンドチェア", "座椅子チェア", "レジャーマット"], "電源・照明": ["ランタン", "モバイルバッテリー", "ケーブル", "充電器", "パソコン"], "健康・安全": ["薬", "ゾルピデム", "ファーストエイドキット"]}, "車中泊": {"寝具": ["枕", "シュラフ×2", "マット×2", "エアマット", "エアポンプ", "ポンプの口", "寝るズボン", "あったか靴下"], "衣類・身支度": ["着替え", "パーカー", "パンツ", "ブラ", "下着", "夜用タンクトップ", "化粧品", "基礎化粧品", "クレンジング", "デオドラント", "日焼け止め", "タオル", "歯ブラシ", "暖冷服"], "調理・飲食": ["なべ", "ガス缶", "ガスバーナー", "シェラカップ＆リッド", "ケトル水筒", "水", "クーラーボックス", "保冷剤", "おやつ", "調味料", "キッチンペーパー"], "電源・照明": ["ランタン", "モバイルバッテリー", "ケーブル", "充電器", "扇風機（首掛け）", "扇風機（手持ち）", "パソコン"], "健康・安全": ["虫よけ", "薬", "ゾルピデム", "ファーストエイドキット"]}, "デイキャン": {"設営・家具": ["ワークマンカーサイドテント", "ポール", "ペグケース", "テーブル", "リクライニングチェア", "グラウンドチェア", "座椅子チェア", "レジャーマット"], "調理・火器": ["なべ", "ガス缶", "ガスバーナー", "焚き火台", "焚き火セット", "薪入れ", "薪", "炭", "木炭", "チャッカマン", "着火材", "シェラカップ＆リッド", "ケトル水筒", "網", "調味料", "キッチンペーパー", "火消し壺"], "飲食・保冷": ["水", "クーラーボックス", "保冷剤", "おやつ"], "身支度": ["パーカー", "日焼け止め", "タオル", "デオドラント"], "電源・暑さ対策": ["ランタン", "モバイルバッテリー", "ケーブル", "充電器", "扇風機（大）", "扇風機（首掛け）", "扇風機（手持ち）"], "健康・安全": ["虫よけ", "薬", "ゾルピデム", "ファーストエイドキット"]}};
const STORAGE_KEY = "mochimono-check-v1";

const clone = obj => JSON.parse(JSON.stringify(obj));
function normalize(data) {
  const out = {};
  for (const [pattern, cats] of Object.entries(data)) {
    out[pattern] = {};
    for (const [cat, names] of Object.entries(cats)) {
      out[pattern][cat] = names.map((x, i) => typeof x === "string"
        ? {id: crypto.randomUUID(), name:x.replace(/×(\d+)$/,""), qty:Number((x.match(/×(\d+)$/)||[])[1]||1), memo:"", checked:false, excluded:false}
        : x);
    }
  }
  return out;
}
let state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || normalize(DEFAULT_DATA);
let currentPattern = localStorage.getItem("mochimono-current-pattern") || Object.keys(state)[0];

const $ = s => document.querySelector(s);
const patternSelect = $("#patternSelect");
const list = $("#list");
const progressText = $("#progressText");
const uncheckedOnly = $("#uncheckedOnly");
const hideExcluded = $("#hideExcluded");
const itemDialog = $("#itemDialog");
let editing = null;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  localStorage.setItem("mochimono-current-pattern", currentPattern);
}
function renderPatterns() {
  patternSelect.innerHTML = "";
  Object.keys(state).forEach(name => {
    const o = document.createElement("option");
    o.value = o.textContent = name;
    if(name === currentPattern) o.selected = true;
    patternSelect.appendChild(o);
  });
}
function esc(s) { return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

function render() {
  renderPatterns();
  list.innerHTML = "";
  const cats = state[currentPattern] || {};
  let total=0, done=0;
  for (const [cat, items] of Object.entries(cats)) {
    const visible = items.filter(it => !(uncheckedOnly.checked && it.checked) && !(hideExcluded.checked && it.excluded));
    total += items.filter(it=>!it.excluded).length;
    done += items.filter(it=>!it.excluded && it.checked).length;
    if(!visible.length) continue;
    const node = $("#categoryTemplate").content.cloneNode(true);
    node.querySelector("h2").textContent = cat;
    const holder = node.querySelector(".items");
    visible.forEach(it => {
      const row = document.createElement("div");
      row.className = "item" + (it.checked ? " done" : "") + (it.excluded ? " excluded" : "");
      row.innerHTML = `
        <input type="checkbox" ${it.checked?"checked":""} aria-label="${esc(it.name)}をチェック">
        <div class="item-main">
          <div class="item-name">${esc(it.name)}${it.qty>1?` ×${it.qty}`:""}</div>
          ${it.memo?`<div class="item-meta">${esc(it.memo)}</div>`:""}
        </div>
        <div class="item-actions">
          <button class="mini edit">編集</button>
          <button class="mini exclude">${it.excluded?"除外解除":"今回は除外"}</button>
          <button class="mini delete">削除</button>
        </div>`;
      row.querySelector('input').addEventListener('change', e => {it.checked=e.target.checked;save();render();});
      row.querySelector('.edit').addEventListener('click',()=>openItemDialog(cat,it));
      row.querySelector('.exclude').addEventListener('click',()=>{it.excluded=!it.excluded;it.checked=false;save();render();});
      row.querySelector('.delete').addEventListener('click',()=>{if(confirm(`「${it.name}」を削除しますか？`)){state[currentPattern][cat]=state[currentPattern][cat].filter(x=>x.id!==it.id);if(!state[currentPattern][cat].length)delete state[currentPattern][cat];save();render();}});
      holder.appendChild(row);
    });
    list.appendChild(node);
  }
  progressText.textContent = `${done} / ${total} 完了`;
  if(!list.children.length) list.innerHTML = '<div class="empty">表示する項目がありません。</div>';
}
function fillCategorySelect(selected="") {
  const select = $("#itemCategory");
  select.innerHTML = "";
  Object.keys(state[currentPattern] || {}).forEach(cat => {
    const o = document.createElement("option");
    o.value = o.textContent = cat;
    select.appendChild(o);
  });
  const add = document.createElement("option");
  add.value = "__new__";
  add.textContent = "＋ 新しいカテゴリを作る";
  select.appendChild(add);

  if(selected && Object.prototype.hasOwnProperty.call(state[currentPattern] || {}, selected)) {
    select.value = selected;
  } else if(select.options.length > 1) {
    select.selectedIndex = 0;
  } else {
    select.value = "__new__";
  }
  toggleNewCategory();
}
function toggleNewCategory() {
  const isNew = $("#itemCategory").value === "__new__";
  $("#newCategoryWrap").classList.toggle("hidden", !isNew);
  $("#newCategory").required = isNew;
  if(!isNew) $("#newCategory").value = "";
}
$("#itemCategory").addEventListener("change", toggleNewCategory);

function openItemDialog(cat="", item=null) {
  editing = item ? {cat, id:item.id} : null;
  $("#itemDialogTitle").textContent = item ? "項目編集" : "項目追加";
  fillCategorySelect(cat);
  $("#newCategory").value = "";
  $("#itemName").value = item?.name || "";
  $("#itemQty").value = item?.qty || 1;
  $("#itemMemo").value = item?.memo || "";
  itemDialog.showModal();
}
$("#itemForm").addEventListener("submit", e => {
  if(e.submitter?.value==="cancel") return;
  e.preventDefault();
  let cat = $("#itemCategory").value;
  if(cat === "__new__") cat = $("#newCategory").value.trim();
  const name=$("#itemName").value.trim();
  if(!cat||!name) return;
  const qty=Math.max(1,Number($("#itemQty").value)||1), memo=$("#itemMemo").value.trim();
  if(editing) {
    const old=state[currentPattern][editing.cat].find(x=>x.id===editing.id);
    Object.assign(old,{name,qty,memo});
    if(cat!==editing.cat) {
      state[currentPattern][editing.cat]=state[currentPattern][editing.cat].filter(x=>x.id!==editing.id);
      if(!state[currentPattern][editing.cat].length) delete state[currentPattern][editing.cat];
      (state[currentPattern][cat] ||= []).push(old);
    }
  } else {
    (state[currentPattern][cat] ||= []).push({id:crypto.randomUUID(),name,qty,memo,checked:false,excluded:false});
  }
  save(); itemDialog.close(); render();
});

patternSelect.addEventListener("change",()=>{currentPattern=patternSelect.value;save();render();});
uncheckedOnly.addEventListener("change",render);
hideExcluded.addEventListener("change",render);
$("#addItem").addEventListener("click",()=>openItemDialog());
$("#clearChecks").addEventListener("click",()=>{if(confirm("このパターンのチェックをすべて外しますか？")){Object.values(state[currentPattern]).flat().forEach(x=>x.checked=false);save();render();}});
$("#duplicatePattern").addEventListener("click",()=>{const name=prompt("複製後のパターン名",currentPattern+" コピー");if(name&& !state[name]){state[name]=clone(state[currentPattern]);Object.values(state[name]).flat().forEach(x=>{x.id=crypto.randomUUID();x.checked=false;});currentPattern=name;save();render();}});
$("#newPattern").addEventListener("click",()=>{const name=prompt("新しいパターン名");if(name&& !state[name]){state[name]={};currentPattern=name;save();render();}});
$("#renamePattern").addEventListener("click",()=>{const name=prompt("新しい名前",currentPattern);if(name&&name!==currentPattern&&!state[name]){state[name]=state[currentPattern];delete state[currentPattern];currentPattern=name;save();render();}});
$("#deletePattern").addEventListener("click",()=>{if(Object.keys(state).length===1)return alert("最後のパターンは削除できません。");if(confirm(`「${currentPattern}」を削除しますか？`)){delete state[currentPattern];currentPattern=Object.keys(state)[0];save();render();}});

let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").classList.remove("hidden");});
$("#installBtn").addEventListener("click",async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").classList.add("hidden");}});
if("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
render();
