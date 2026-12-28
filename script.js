// 每日护身符 - 全是好签，没有坏签

const charms = [
    // 经典好运
    { symbol: "🍀", name: "四叶草", desc: "幸运指数爆表！今天适合买彩票、表白、做任何想做的事" },
    { symbol: "🌈", name: "彩虹桥", desc: "雨过天晴，所有烦恼都会变成美好的惊喜" },
    { symbol: "⭐", name: "幸运星", desc: "星星为你眨眼，今晚会有好梦" },
    { symbol: "🌙", name: "月光守护", desc: "温柔的月光会保护你，今晚睡得特别香" },
    { symbol: "☀️", name: "小太阳", desc: "你就像小太阳一样发光发热，大家都喜欢你" },
    { symbol: "🌸", name: "樱花瓣", desc: "美好如樱花般降临，今天会遇到让你微笑的事" },
    { symbol: "💎", name: "幸运宝石", desc: "你发现了隐藏的宝藏！今天会有意外之喜" },
    { symbol: "🦋", name: "蝴蝶效应", desc: "你轻轻扇动翅膀，好运就会连锁反应般涌来" },
    { symbol: "🦄", name: "独角兽", desc: "稀有度MAX！今天是传说中的幸运日" },
    { symbol: "🍉", name: "夏日西瓜", desc: "甜甜的西瓜味好运，清凉一夏" },

    // 网络热梗版
    { symbol: "🫰", name: "已老实，求放过", desc: "坏运气已老实，今天它不敢惹你" },
    { symbol: "😌", name: "没事哒没事哒", desc: "无论发生什么，内心都稳如老狗" },
    { symbol: "😏", name: "嘻嘻不嘻嘻", desc: "表面淡定，内心狂喜，今天有隐藏好事" },
    { symbol: "🍽️", name: "你真是饿了", desc: "饿了对吧？今天会遇到让你'吃饱饱'的好事" },
    { symbol: "👔", name: "去班味成功", desc: "今天的你毫无班味，活力满满" },
    { symbol: "🤢", name: "恶心穿搭护体", desc: "穿得舒服最重要，今天零压力" },
    { symbol: "💪", name: "硬控全场", desc: "今天你就是主角，气场两米八" },
    { symbol: "🎭", name: "抽象圣体", desc: "你的抽象程度刚刚好，大家都觉得你很可爱" },

    // 搞怪好运
    { symbol: "🦐", name: "虾头护身", desc: "虾头虾头，烦恼到头，好运开头" },
    { symbol: "🐸", name: "孤寡青蛙", desc: "孤寡孤寡？不！今天你是快乐蛙" },
    { symbol: "🍋", name: "柠檬精退散", desc: "酸别人不如酸自己？不，今天你是被羡慕的那个" },
    { symbol: "🐟", name: "摸鱼大师", desc: "今天摸鱼不会被发现，还会摸到大鱼" },
    { symbol: "🛏️", name: "躺平赢家", desc: "躺着也能赢，今天适合休息，好运自动上门" },
    { symbol: "🍚", name: "干饭之魂", desc: "今天吃嘛嘛香，外卖还会多加料" },
    { symbol: "🐱", name: "猫猫附体", desc: "今天你可以像猫一样任性，还有人宠着" },
    { symbol: "🐶", name: "狗狗运旺", desc: "忠诚的狗狗运，朋友都会对你好" },

    // 灭霸特别版
    { symbol: "🫰", name: "灭霸响指", desc: "啪！你50%的烦恼已灰飞烟灭", special: "thanos" },
    { symbol: "💜", name: "无限手套", desc: "六颗宝石集齐，今天你说啥就是啥", special: "thanos" },
    { symbol: "🌌", name: "宇宙平衡", desc: "宇宙为你调整了平衡，今天事事顺心", special: "thanos" },
];

let drawCount = 0;
let todayCharms = [];

function drawCharm() {
    const btn = document.getElementById('drawBtn');
    const display = document.getElementById('charmDisplay');
    const symbol = document.getElementById('charmSymbol');
    const name = document.getElementById('charmName');
    const desc = document.getElementById('charmDesc');

    // 按钮动画
    btn.disabled = true;
    btn.textContent = '抽取中...';

    // 模拟抽取动画
    let spins = 0;
    const spinInterval = setInterval(() => {
        const random = charms[Math.floor(Math.random() * charms.length)];
        symbol.textContent = random.symbol;
        name.textContent = random.name;
        spins++;

        if (spins > 10) {
            clearInterval(spinInterval);

            // 最终结果
            const finalCharm = charms[Math.floor(Math.random() * charms.length)];
            symbol.textContent = finalCharm.symbol;
            name.textContent = finalCharm.name;
            desc.textContent = finalCharm.desc;

            // 灭霸特效
            if (finalCharm.special === 'thanos') {
                display.classList.add('thanos-effect');
                setTimeout(() => {
                    display.classList.remove('thanos-effect');
                }, 500);
            }

            display.classList.add('active');

            // 添加到历史
            todayCharms.push(finalCharm);
            updateHistory();

            // 恢复按钮
            btn.disabled = false;
            btn.textContent = '🎲 再抽一次';

            drawCount++;
            if (drawCount >= 5) {
                btn.textContent = '🎲 今天抽了很多了，休息一下吧';
            }
        }
    }, 100);
}

function updateHistory() {
    const historyList = document.getElementById('historyList');

    if (todayCharms.length === 0) {
        historyList.innerHTML = '<p class="empty">还没有抽取记录</p>';
        return;
    }

    historyList.innerHTML = todayCharms.map(charm =>
        `<span class="history-item">${charm.symbol} ${charm.name}</span>`
    ).join('');
}

// 页面加载时显示当前日期
window.onload = function() {
    const today = new Date();
    const dateStr = today.toLocaleDateString('zh-CN', {
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });

    const subtitle = document.querySelector('.subtitle');
    subtitle.textContent = `${dateStr} · 抽一个今日好运符号，全是好签，没有坏签`;
};
