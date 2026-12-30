registerRevision({
  id: "8b6",
  title: "跨越文化",
  english: "Crossing Cultures",
  steps: [
    {"frame": "People are ＿＿ and smile when they meet friends.", "answer": "friendly", "distractors": ["friend", "friendship"], "zh": "人們很友好，見到朋友時微笑", "model": "model-friendly-8b6", "beat": [1, 12.44, 17.62]},
    {"frame": "We are supposed to ＿＿ and say thank you at the table.", "answer": "wait", "distractors": ["waited", "waits"], "zh": "我們應該等待，在餐桌上說謝謝", "model": "model-table-8b6", "beat": [1, 17.62, 22.59]},
    {"frame": "It is ＿＿ at home, but improper in a quiet library.", "answer": "informal", "distractors": ["informally", "inform"], "zh": "在家是非正式的，但在安靜的圖書館是不當的", "model": "model-informal-8b6", "beat": [2, 0.0, 6.78]},
    {"frame": "I am ＿＿ when friends share their custom with me.", "answer": "thankful", "distractors": ["thanks", "thankfully"], "zh": "當朋友和我分享他們的習俗時，我很感恩", "model": "model-custom-8b6", "beat": [2, 6.78, 12.33]},
    {"frame": "Some actions are ＿＿, so we are supposed to ask first.", "answer": "unsafe", "distractors": ["unsafely", "safely"], "zh": "有些行為不安全，所以我們應該先問", "model": "model-unsafe-8b6", "beat": [2, 12.33, 18.59]},
    {"question": "先学问候还是先学餐桌礼仪？", "routes": [{"frame": "We are supposed to ＿＿ and speak politely to older people.", "answer": "smile", "distractors": ["smiled", "smiles"], "zh": "我們應該微笑，禮貌地和老人說話", "model": "model-greetings-8b6", "beat": [3, 5.46, 11.57], "label": "先学问候 · Greetings first!"}, {"frame": "We will make ＿＿ unless we forget good manners.", "answer": "friends", "distractors": ["friend", "friendly"], "zh": "除非我們忘記好禮儀，否則我們會交到朋友", "model": "model-manners-8b6", "beat": [3, 16.99, 22.51], "label": "先学餐桌礼仪 · Manners first!"}]},
    {"frame": "We learn ＿＿ so that we can be friendly to everyone.", "answer": "customs", "distractors": ["customary", "customarily"], "zh": "我們學習俗，以便對每個人友好", "model": "model-everyone-8b6", "beat": [3, 22.51, 28.39]},
    {"frame": "We show we are thankful by saying ＿＿ you sincerely.", "answer": "thank", "distractors": ["thanks", "thanked"], "zh": "我們通過真誠地說謝謝來表現感恩", "model": "model-sincerely-8b6", "beat": [4, 5.18, 10.72]},
    {"frame": "We are supposed to be ＿＿ unless we need help.", "answer": "quiet", "distractors": ["quietly", "quietness"], "zh": "除非我們需要幫助，否則我們應該安靜", "model": "model-quiet-8b6", "beat": [4, 10.72, 15.85]},
    {"frame": "Informal talk is okay with ＿＿ friends at home.", "answer": "close", "distractors": ["closely", "closes"], "zh": "和家裡的親密朋友非正式談話可以", "model": "model-talk-8b6", "beat": [4, 15.85, 20.88]},
    {"frame": "It is improper to use a ＿＿ at a formal dinner.", "answer": "phone", "distractors": ["phoned", "phones"], "zh": "在正式晚餐使用手機是不當的", "model": "model-phone-8b6", "beat": [4, 20.88, 26.54]},
    {"frame": "Our ＿＿ teach us manners and customs every day.", "answer": "families", "distractors": ["family", "familiar"], "zh": "我們的家人每天教我們禮儀和習俗", "model": "model-families-8b6", "beat": [5, 0.0, 5.46]},
    {"question": "学习问候还是学习餐桌礼仪？", "routes": [{"frame": "I smile and say ＿＿ unless my friend is busy.", "answer": "hello", "distractors": ["helping", "greet"], "zh": "除非我的朋友忙，否則我微笑說你好", "model": "model-hello-8b6", "beat": [5, 5.46, 10.76], "label": "学习问候 · Greetings!"}, {"frame": "I ＿＿ for others unless the host asks me to start.", "answer": "wait", "distractors": ["waits", "waiting"], "zh": "除非主人請我開始，否則我等待別人", "model": "model-host-8b6", "beat": [5, 10.76, 15.89], "label": "学习餐桌礼仪 · Manners!"}]},
    {"frame": "We ＿＿ customs by learning and being thankful.", "answer": "respect", "distractors": ["respected", "respects"], "zh": "我們通過學習和感恩來尊重習俗", "model": "model-respect-8b6", "beat": [5, 15.89, 21.74]},
    {"frame": "Good ＿＿ help us unless we forget to be friendly.", "answer": "manners", "distractors": ["manner", "mannerly"], "zh": "除非我們忘記友好，否則好禮儀幫助我們", "model": "model-important-8b6", "beat": [5, 21.74, 27.28]}
  ]
});
