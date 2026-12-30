registerRevision({
  id: "8b4",
  title: "自然奇观",
  english: "The Wonders of Nature",
  steps: [
    {"frame": "The mountain ＿＿ is the most beautiful natural place here.", "answer": "lake", "distractors": ["desert", "sky"], "zh": "山湖是這裡最美麗的自然地方", "model": "model-lake-8b4", "beat": [1, 12.97, 18.97]},
    {"frame": "This river is the ＿＿ and widest river in our pictures.", "answer": "longest", "distractors": ["long", "longer"], "zh": "這條河是我們圖畫中最長最寬的河", "model": "model-longest-8b4", "beat": [1, 18.97, 24.74]},
    {"frame": "The snowy mountain is the ＿＿ and coldest place.", "answer": "highest", "distractors": ["high", "higher"], "zh": "雪山是最高最冷的地方", "model": "model-highest-8b4", "beat": [2, 0.0, 6.04]},
    {"frame": "The ＿＿ is the most active animal in the forest.", "answer": "monkey", "distractors": ["book", "leaf"], "zh": "猴子是森林中最活躍的動物", "model": "model-active-8b4", "beat": [2, 6.04, 11.24]},
    {"frame": "Nature can be ＿＿, so we must be careful near rivers.", "answer": "dangerous", "distractors": ["safely", "danger"], "zh": "自然可能危險，所以我們在河邊必須小心", "model": "model-dangerous-8b4", "beat": [2, 11.24, 17.39]},
    {"question": "先看山还是先看河？", "routes": [{"frame": "The mountain is a wonder because it touches the ＿＿.", "answer": "clouds", "distractors": ["chairs", "books"], "zh": "山是奇觀，因為它觸摸雲朵", "model": "model-mountain-8b4", "beat": [3, 5.22, 10.77], "label": "先看山 · Mountain first!"}, {"frame": "The river is a wonder because it gives life to ＿＿.", "answer": "fields", "distractors": ["clocks", "desks"], "zh": "河是奇觀，因為它給田野生命", "model": "model-river-8b4", "beat": [3, 15.95, 22.25], "label": "先看河 · River first!"}]},
    {"frame": "＿＿ is the greatest wonder, and nature is most amazing.", "answer": "Life", "distractors": ["Lives", "Living"], "zh": "生命是最大的奇觀，自然最了不起", "model": "model-life-8b4", "beat": [3, 22.25, 28.81]},
    {"frame": "We should walk ＿＿ and stay with a teacher.", "answer": "slowly", "distractors": ["slow", "slower"], "zh": "我們應該慢慢走，和老師在一起", "model": "model-safely-8b4", "beat": [4, 5.62, 10.64]},
    {"frame": "The forest is the ＿＿ and greenest place.", "answer": "quietest", "distractors": ["quiet", "quieter"], "zh": "森林是最安靜最綠的地方", "model": "model-forest-8b4", "beat": [4, 10.64, 16.64]},
    {"frame": "A ＿＿ is the most dangerous, so we stay inside.", "answer": "storm", "distractors": ["sunbeam", "rainbow"], "zh": "暴風最危險，所以我們待在室內", "model": "model-storm-8b4", "beat": [4, 16.64, 22.6]},
    {"frame": "The ＿＿ runs the fastest of all animals.", "answer": "cheetah", "distractors": ["tree", "stone"], "zh": "獵豹是所有動物中跑得最快的", "model": "model-fastest-8b4", "beat": [4, 22.6, 27.66]},
    {"frame": "The best way is to keep rivers and mountains ＿＿.", "answer": "clean", "distractors": ["cleanly", "cleans"], "zh": "最好的方法是保持河流和山潔淨", "model": "model-clean-8b4", "beat": [5, 0.0, 5.46]},
    {"question": "爬山还是沿河走？", "routes": [{"frame": "It is ＿＿ than clouds and colder than winter.", "answer": "higher", "distractors": ["highest", "high"], "zh": "它比雲更高，比冬天更冷", "model": "model-climb-8b4", "beat": [5, 5.46, 11.0], "label": "爬山 · Climb a mountain"}, {"frame": "It is ＿＿ than roads and wider than lakes.", "answer": "longer", "distractors": ["longest", "long"], "zh": "它比道路更長，比湖更寬", "model": "model-follow-8b4", "beat": [5, 11.0, 16.17], "label": "沿河走 · Follow a river"}]},
    {"frame": "We love them because they are the most beautiful ＿＿.", "answer": "gifts", "distractors": ["giving", "give"], "zh": "我們愛它們，因為它們是最美麗的禮物", "model": "model-gifts-8b4", "beat": [5, 16.17, 22.06]},
    {"frame": "We ＿＿ nature by keeping it clean and safe.", "answer": "protect", "distractors": ["protecting", "protects"], "zh": "我們通過保持自然潔淨安全來保護它", "model": "model-protect-8b4", "beat": [5, 22.06, 27.28]}
  ]
});
