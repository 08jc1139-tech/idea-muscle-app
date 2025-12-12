export const MODULE_TYPES = {
    RANDOM_WORDS: 'random_words',
    SCENARIO: 'scenario', // "What if..." / Constraints
    OSBORN: 'osborn', // Osborn's Checklist
    NEGATIVE: 'negative' // Negative constraints / Forbidden items
};

export const WORD_LIST = [
    "海", "時計", "静寂", "山", "コーヒー", "影",
    "サイバーパンク", "橋", "鏡", "鍵", "窓", "雨",
    "図書館", "チケット", "ラジオ", "幽霊", "梯子", "月",
    "森", "鎖", "砂漠", "ネオン", "仮面", "階段",
    "猫", "宇宙船", "チョコレート", "靴下", "ピアノ", "深海"
];

export const SCENARIOS = [
    "もし重力が今の半分になったら？",
    "もし人間が光合成できるようになったら？",
    "ターゲットが「猫」だけのサービスなら？",
    "もし「言葉」が有料になったら？",
    "予算が0円だったらどうする？",
    "100年後の未来で流行るものは？",
    "もし全員が嘘をつけなくなったら？",
    "子供しか使えないWebサービスとは？"
];

export const OSBORN_CHECKLIST = [
    { type: "転用", text: "他に使い道はないか？" },
    { type: "応用", text: "他のアイデアを真似できないか？" },
    { type: "変更", text: "色、形、音、匂いを変えたら？" },
    { type: "拡大", text: "大きく、高く、長く、回数を増やしたら？" },
    { type: "縮小", text: "小さく、軽く、短く、省略したら？" },
    { type: "代用", text: "材料、場所、人を代えられないか？" },
    { type: "置換", text: "順序、構成、配置を入れ替えたら？" },
    { type: "逆転", text: "上下左右、役割を逆にしたら？" },
    { type: "結合", text: "合体、混ぜる、セットにしたら？" }
];

export const NEGATIVE_CONSTRAINTS = [
    "「アプリ」という言葉を使ってはいけない",
    "電気を使ってはいけない",
    "画面を使ってはいけない",
    "手を使って操作してはいけない",
    "文字を使ってはいけない",
    "3秒以上考えさせてはいけない",
    "既存のSNSを使ってはいけない",
    "ユーザー登録させてはいけない"
];

/**
 * Helper to get random items from an array
 */
export const getRandomItems = (array, count) => {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

/**
 * Helper to get a random module configuration
 */
export const getRandomModule = () => {
    const types = Object.values(MODULE_TYPES);
    const selectedType = types[Math.floor(Math.random() * types.length)];

    let content = {};

    switch (selectedType) {
        case MODULE_TYPES.RANDOM_WORDS:
            content = {
                title: "ランダム単語連想",
                instruction: "表示された単語を組み合わせて、新しいアイデアを出してください。",
                data: getRandomItems(WORD_LIST, 3)
            };
            break;
        case MODULE_TYPES.SCENARIO:
            content = {
                title: "強制発想 (What If)",
                instruction: "この状況下で成立するアイデアを出してください。",
                data: getRandomItems(SCENARIOS, 1)
            };
            break;
        case MODULE_TYPES.OSBORN:
            const item = getRandomItems(OSBORN_CHECKLIST, 1)[0];
            content = {
                title: "オズボーンのチェックリスト",
                instruction: `「${item.type}」の視点でアイデアを変形させてください。`,
                data: [item.text]
            };
            break;
        case MODULE_TYPES.NEGATIVE:
            content = {
                title: "否定要件 (Negative)",
                instruction: "以下の制約を絶対に守った上で、解決策を出してください。",
                data: getRandomItems(NEGATIVE_CONSTRAINTS, 1)
            };
            break;
        default:
            content = { title: "Error", data: [] };
    }

    return { type: selectedType, ...content };
};
