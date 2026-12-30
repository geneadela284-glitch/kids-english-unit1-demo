registerRevision({
  id: "8b7",
  title: "好书伴我行",
  english: "A Good Read",
  steps: [
    {"frame": "I have already read a ＿＿ about a helpful girl.", "answer": "novel", "distractors": ["novels", "novelist"], "zh": "我已經讀了一本關於樂於助人女孩的小說", "model": "model-girl-8b7", "beat": [1, 11.65, 17.5]},
    {"frame": "The writer has ＿＿ many stories since she was young.", "answer": "written", "distractors": ["write", "wrote"], "zh": "這位作家從年輕時就寫了很多故事", "model": "model-writer-8b7", "beat": [1, 17.5, 23.16]},
    {"frame": "Yes, I have read a ＿＿ novel, and it was wonderful.", "answer": "long", "distractors": ["longer", "length"], "zh": "是的，我讀過長篇小說，它很精彩", "model": "model-long-8b7", "beat": [2, 0.0, 6.19]},
    {"frame": "He was ＿＿ at first, but he learned to help others.", "answer": "selfish", "distractors": ["self", "selfishly"], "zh": "他起初自私，但學會了幫助別人", "model": "model-selfish-8b7", "beat": [2, 6.19, 12.03]},
    {"frame": "I have not ＿＿ it yet, but I have read half.", "answer": "finished", "distractors": ["finish", "finishing"], "zh": "我還沒讀完，但已經讀了一半", "model": "model-half-8b7", "beat": [2, 12.03, 18.03]},
    {"question": "先读故事还是先读小说？", "routes": [{"frame": "I have read a ＿＿ about a helpful writer.", "answer": "story", "distractors": ["stories", "storytellers"], "zh": "我讀了一個關於樂於助人作家的故事", "model": "model-stories-8b7", "beat": [3, 5.14, 10.31], "label": "先读故事 · Stories first!"}, {"frame": "I have read this ＿＿ since last Monday.", "answer": "novel", "distractors": ["novels", "novelists"], "zh": "我從上週一就讀這本小說", "model": "model-novels-8b7", "beat": [3, 15.77, 21.02], "label": "先读小说 · Novels first!"}]},
    {"frame": "Good books have helped us ＿＿ and dream since childhood.", "answer": "learn", "distractors": ["learned", "learns"], "zh": "好書從童年起就幫助我們學習和夢想", "model": "model-childhood-8b7", "beat": [3, 21.02, 27.24]},
    {"frame": "Reading has helped us learn ＿＿ and ideas.", "answer": "words", "distractors": ["word", "worded"], "zh": "閱讀幫助我們學習詞語和想法", "model": "model-ideas-8b7", "beat": [4, 5.22, 10.4]},
    {"frame": "I have been to the ＿＿ many times this year.", "answer": "library", "distractors": ["libraries", "librarian"], "zh": "我今年去過圖書館很多次", "model": "model-library-8b7", "beat": [4, 10.4, 15.46]},
    {"frame": "She has ＿＿ to get a novel for us.", "answer": "gone", "distractors": ["go", "going"], "zh": "她去給我們拿小說了", "model": "model-gone-8b7", "beat": [4, 15.46, 20.37]},
    {"frame": "I have learned to be ＿＿, not selfish.", "answer": "helpful", "distractors": ["helpfully", "helpfulness"], "zh": "我學會了樂於助人，不自私", "model": "model-helpful-8b7", "beat": [4, 20.37, 25.09]},
    {"frame": "Lulu has already ＿＿ a short story for us.", "answer": "written", "distractors": ["write", "wrote"], "zh": "Lulu已經為我們寫了一個短故事", "model": "model-short-8b7", "beat": [5, 0.0, 4.98]},
    {"question": "读小说还是写故事？", "routes": [{"frame": "I have ＿＿ a novel by a famous writer.", "answer": "chosen", "distractors": ["choose", "chose"], "zh": "我選擇了一本著名作家的小說", "model": "model-chosen-8b7", "beat": [5, 4.98, 10.0], "label": "读小说 · Novel!"}, {"frame": "I have ＿＿ a story about a helpful friend.", "answer": "written", "distractors": ["write", "wrote"], "zh": "我寫了一個關於樂於助人朋友的故事", "model": "model-written-8b7", "beat": [5, 10.0, 15.06], "label": "写故事 · Story!"}]},
    {"frame": "I have ＿＿ reading since I was six years old.", "answer": "loved", "distractors": ["love", "loving"], "zh": "我從六歲起就愛閱讀", "model": "model-six-8b7", "beat": [5, 15.06, 20.38]},
    {"frame": "A good read has ＿＿ new worlds for us.", "answer": "opened", "distractors": ["open", "opens"], "zh": "好閱讀為我們打開了新世界", "model": "model-worlds-8b7", "beat": [5, 20.38, 25.33]}
  ]
});
