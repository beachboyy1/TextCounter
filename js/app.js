document.addEventListener('DOMContentLoaded', function() {
// 1. 获取页面中的 DOM 元素
const editor = document.getElementById('editor');
const wordCountInput = document.getElementById('wordCount');
const numberCountInput = document.getElementById('numberCount');
// 2. 绑定实时监听输入事件 (类似 JavaFX 的 Listener)
editor.addEventListener('input', function() {
const text = editor.value;
const result = analyzeText(text);
// 3. 将计算结果渲染写回页面
wordCountInput.value = result.words;
numberCountInput.value = result.numbers;
});
/**
* 核心统计引擎函数
* 基于正则表达式实现,极具扩展性
*/
function analyzeText(text) {
if (!text.trim()) {
return { words: 0, numbers: 0 };
}
// 匹配连续的英文单词
const wordsMatch = text.match(/[a-zA-Z]+/g);
const wordsCount = wordsMatch ? wordsMatch.length : 0;
// 匹配连续的纯数字串
const numbersMatch = text.match(/\d+/g);
const numbersCount = numbersMatch ? numbersMatch.length : 0;
return {
words: wordsCount,
numbers: numbersCount
};
}
});