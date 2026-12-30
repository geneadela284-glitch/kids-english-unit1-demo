registerRevision({
  id: "8b5",
  title: "大自然的脾气",
  english: "Nature's Temper",
  steps: [
    {"frame": "I was ＿＿ at home when the rain started.", "answer": "reading", "distractors": ["read", "reads"], "zh": "雨開始時我正在家看書", "model": "model-reading-8b5", "beat": [1, 13.15, 18.17]},
    {"frame": "I was ＿＿ windows while the wind was blowing.", "answer": "closing", "distractors": ["close", "closes"], "zh": "風吹時我正在關窗戶", "model": "model-windows-8b5", "beat": [1, 18.17, 23.08]},
    {"frame": "I was ＿＿ and stayed away from windows.", "answer": "careful", "distractors": ["care", "carefully"], "zh": "我很小心，遠離窗戶", "model": "model-careful-8b5", "beat": [2, 0.0, 4.99]},
    {"frame": "A boy was ＿＿ and played near the river.", "answer": "careless", "distractors": ["carelessly", "care"], "zh": "一個男孩很粗心，在河邊玩耍", "model": "model-careless-8b5", "beat": [2, 4.99, 9.85]},
    {"frame": "In a ＿＿, water rises, so we must move to high places.", "answer": "flood", "distractors": ["floods", "flooded"], "zh": "洪水中水上升，所以我們必須移到高處", "model": "model-water-8b5", "beat": [2, 9.85, 16.56]},
    {"question": "先说下雨还是先说洪水？", "routes": [{"frame": "I was ＿＿ home when the rain fell heavily.", "answer": "walking", "distractors": ["walk", "walks"], "zh": "雨下得大時我正在走回家", "model": "model-rain-8b5", "beat": [3, 4.98, 9.96], "label": "先说下雨 · Rain first!"}, {"frame": "We should move to ＿＿ places and stay with adults.", "answer": "high", "distractors": ["height", "highly"], "zh": "我們應該移到高處，和大人在一起", "model": "model-flood-8b5", "beat": [3, 15.22, 20.49], "label": "先说洪水 · Flood first!"}]},
    {"frame": "If we are ＿＿, we will not be unlucky.", "answer": "careful", "distractors": ["care", "carefully"], "zh": "如果我們小心，我們就不會倒霉", "model": "model-unlucky-8b5", "beat": [3, 20.49, 25.63]},
    {"frame": "We should listen to weather ＿＿ and stay inside.", "answer": "news", "distractors": ["new", "newly"], "zh": "我們應該聽天氣消息，待在室內", "model": "model-news-8b5", "beat": [4, 5.5, 10.56]},
    {"frame": "She was closing ＿＿ while the rain was falling.", "answer": "doors", "distractors": ["door", "doored"], "zh": "雨下時她正在關門", "model": "model-doors-8b5", "beat": [4, 10.56, 15.51]},
    {"frame": "We should not walk through ＿＿ water alone.", "answer": "flood", "distractors": ["floods", "floods of"], "zh": "我們不應該獨自走過洪水", "model": "model-alone-8b5", "beat": [4, 15.51, 20.61]},
    {"frame": "The careless boy was ＿＿ and got wet shoes.", "answer": "unlucky", "distractors": ["unluckily", "luck"], "zh": "粗心的男孩很倒霉，鞋子濕了", "model": "model-shoes-8b5", "beat": [4, 20.61, 26.45]},
    {"frame": "We help carefully and ask ＿＿ for help.", "answer": "adults", "distractors": ["warmly", "adult"], "zh": "我們小心地幫助，向大人求助", "model": "model-adults-8b5", "beat": [5, 0.0, 5.14]},
    {"question": "留在家里还是帮助邻居？", "routes": [{"frame": "I was ＿＿ stories while the storm was passing.", "answer": "reading", "distractors": ["read", "reads"], "zh": "暴風雨過去時我正在讀故事", "model": "model-home-8b5", "beat": [5, 5.14, 10.04], "label": "留在家里 · Home!"}, {"frame": "I was ＿＿ warm water while adults were helping neighbors.", "answer": "sharing", "distractors": ["share", "shares"], "zh": "大人幫助鄰居時我正在分享溫水", "model": "model-neighbors-8b5", "beat": [5, 10.04, 15.25], "label": "帮助邻居 · Neighbors!"}]},
    {"frame": "We stay careful, listen to adults and ＿＿ calmly.", "answer": "wait", "distractors": ["waited", "waiting"], "zh": "我們保持小心，聽大人的話，平靜等待", "model": "model-calm-8b5", "beat": [5, 15.25, 21.28]},
    {"frame": "We learn so that we can stay ＿＿ in rain and floods.", "answer": "safe", "distractors": ["safety", "safely"], "zh": "我們學習，以便在雨和洪水中保持安全", "model": "model-safe-8b5", "beat": [5, 21.28, 27.23]}
  ]
});
