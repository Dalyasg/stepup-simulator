<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 🎯 StepUp | ستب أب: محاكي اختبار STEP

A realistic **STEP-style English test simulator** for Saudi learners preparing for the *Standardized Test of English Proficiency*.

**▶ Take the mock test:** https://dalyasg.github.io/stepup-simulator/

## Exam-like experience
## 🔄 A brand-new test on every attempt
- **16 original reading passages** and **12 listening clips**: each test draws a different set (it avoids the ones you saw last time) and shuffles question and answer order
- **30 grammar generators** and **16 compositional generators** build fresh sentences with random names, places and words
- **27,000+ unique items** in a 3,000-test stress run; two attempts share about 1 question in 40
- Each test gets a **test code** (seeded random), so the same test can be reproduced

| Section | Weight | Quick mock (60 min) | Full STEP length (3 h) |
|---|---|---|---|
| Reading comprehension | 40% | 16 | 40 |
| Structure (grammar) | 30% | 12 | 30 |
| Listening comprehension | 20% | 8 (text-to-speech, 2 plays) | 20 |
| Compositional analysis | 10% | 4 | 10 |

- ⏱ **Countdown timer** with a low-time warning and auto-submit
- 🗺️ **Question map** with answered and ⚑ flagged states; move freely between questions
- 📊 **Weighted score out of 100**, level band, per-section bars and targeted study tips
- 🔍 **Review mode** shows the right answer and an explanation for every question
- 🧑‍🏫 **Practice mode** gives instant feedback after each answer
- Arabic ⇄ English interface (the questions stay in English, as in the real test)

> ⚠️ Independent practice tool. All questions are **original**, written in the STEP format, and the tool is **not affiliated with Qiyas / ETEC**. To add content, extend `PASSAGES`, `LISTEN`, `STRUCT` or `COMP` in `js/bank.js`.

## Project structure
```
index.html      markup
css/style.css   styles
js/bank.js      passages, clips and question generators
js/i18n.js      Arabic/English interface
js/app.js       exam engine: timer, map, scoring, review
```

---
Built by **Dalia Alotibi** · Trainer & EdTech builder
