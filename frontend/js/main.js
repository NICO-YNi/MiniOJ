/**
 * MiniOJ Phase 0 —— 静态题目列表页逻辑
 * 新增：点击「通过率」表头，按通过率升/降序切换
 */

// ===== 模拟数据（未来来自后端 /api/problems）=====
const problems = [
  { id: 1001, title: "A + B Problem",        difficulty: "easy",   accepted: 4210, submitted: 4520 },
  { id: 1002, title: "两数之和",              difficulty: "easy",   accepted: 3120, submitted: 5120 },
  { id: 1003, title: "最长递增子序列",         difficulty: "medium", accepted: 1830, submitted: 4210 },
  { id: 1004, title: "二叉树的层序遍历",       difficulty: "medium", accepted: 2210, submitted: 3900 },
  { id: 1005, title: "合并 K 个升序链表",     difficulty: "hard",   accepted: 640,  submitted: 3100 },
  { id: 1006, title: "判断回文数",            difficulty: "easy",   accepted: 3890, submitted: 4300 },
  { id: 1007, title: "最小生成树（Kruskal）",  difficulty: "hard",   accepted: 520,  submitted: 2400 },
];

// ===== 状态 =====
let currentFilter = "all";
let keyword = "";
let sortAsc = true;   // ① 新状态：true=升序（低通过率在前），false=降序

// ===== DOM 查找 =====
const tbody = document.getElementById("problem-tbody");
const emptyTip = document.getElementById("empty-tip");
const searchInput = document.getElementById("search-input");
const filterGroup = document.getElementById("difficulty-filter");
const rateHeader = document.getElementById("rate-header");  // ② 新增：表头
const sortArrow = document.getElementById("sort-arrow");   // ② 新增：箭头

const difficultyText = { easy: "简单", medium: "中等", hard: "困难" };

// ③ 派生值：通过率 = 通过数 / 提交数（排序用原始比值，不用百分比字符串）
const rateOf = (p) => p.accepted / p.submitted;

// ===== 渲染函数 =====
function render() {
  const list = problems.filter((p) => {
    const matchDiff = currentFilter === "all" || p.difficulty === currentFilter;
    const matchKeyword =
      p.title.toLowerCase().includes(keyword) || String(p.id).includes(keyword);
    return matchDiff && matchKeyword;
  });

  // ④ 排序：必须传比较函数。不传的话 sort() 默认按字符串排，[2,10] 会变成 [10,2]
  list.sort((a, b) => (sortAsc ? rateOf(a) - rateOf(b) : rateOf(b) - rateOf(a)));

  tbody.innerHTML = list
    .map((p) => {
      const rate = (rateOf(p) * 100).toFixed(1);   // ⑤ 显示用：模板字符串里插入百分比
      return `
        <tr>
          <td>${p.id}</td>
          <td>${p.title}</td>
          <td><span class="diff diff-${p.difficulty}">${difficultyText[p.difficulty]}</span></td>
          <td class="acceptance">${rate}%</td>
        </tr>`;
    })
    .join("");

  emptyTip.hidden = list.length !== 0;
}

// ===== 事件绑定 =====
searchInput.addEventListener("input", (e) => {
  keyword = e.target.value.trim().toLowerCase();
  render();
});

filterGroup.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  e.target.classList.add("active");
  currentFilter = e.target.dataset.diff;
  render();
});

// ⑥ 新增：点表头 → 翻转状态 → 更新箭头 → 重渲染
rateHeader.addEventListener("click", () => {
  sortAsc = !sortAsc;
  sortArrow.textContent = sortAsc ? "↑" : "↓";
  render();
});

// 首次渲染
sortArrow.textContent = "↑";
render();
