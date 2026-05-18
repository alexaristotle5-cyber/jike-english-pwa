import type { SentenceStudyItem } from "../types/sentence";

export const sentences: SentenceStudyItem[] = [
  {
    id: "0001",
    targetWord: "stage / pretext",
    jpSentence:
      "On September 18, 1931, Japanese officers staged the Mukden Incident near Shenyang and used it as a pretext to occupy Northeast China.",
    kanaSentence:
      "朗读提示：staged /steɪdʒd/；Mukden Incident /ˈmʌkdən ˈɪnsɪdənt/；pretext /ˈpriːtekst/；occupy /ˈɑːkjupaɪ/。",
    cnTranslation: "1931年9月18日，日本军官在沈阳附近制造九一八事变，并以此为借口占领中国东北。",
    work: "近现代史英语",
    audioSrc: "/assets/audio/sentences/0001.wav",
    hint: {
      firstKana: "On September 18, 1931",
      difficultWordReading: "staged / pretext / occupy",
      cnKeyword: "九一八事变 / 借口 / 占领东北",
    },
    wordNotes: [
      "stage：策划、制造某个事件，常用于 staged an incident。",
      "Mukden Incident：九一八事变，也常译为奉天事变。",
      "pretext：借口、托词，常见搭配是 use something as a pretext。",
      "occupy：占领、占据，occupy Northeast China 表示占领中国东北。",
    ],
    grammarNotes: [
      "On + 具体日期：表示某事发生在某一天。",
      "used it as a pretext to occupy...：把 it 当作借口，后面用 to do 表示目的。",
      "near Shenyang：地点补充，说明事件发生在沈阳附近。",
    ],
  },
  {
    id: "0002",
    targetWord: "expansion / aggression",
    jpSentence: "Japan's expansion into Manchuria marked the beginning of its large-scale aggression against China.",
    kanaSentence:
      "朗读提示：expansion /ɪkˈspænʃən/；Manchuria /mænˈtʃʊriə/；large-scale /ˌlɑːrdʒ ˈskeɪl/；aggression /əˈɡreʃən/。",
    cnTranslation: "日本向中国东北的扩张，标志着其对中国大规模侵略的开始。",
    work: "近现代史英语",
    audioSrc: "/assets/audio/sentences/0002.wav",
    hint: {
      firstKana: "Japan's expansion",
      difficultWordReading: "expansion / marked / aggression",
      cnKeyword: "扩张 / 标志开始 / 侵略",
    },
    wordNotes: [
      "expansion into...：向某地扩张。",
      "mark the beginning of...：标志着……的开始。",
      "large-scale：大规模的，常放在名词前作定语。",
      "aggression against...：对……的侵略或攻击。",
    ],
    grammarNotes: [
      "Japan's expansion into Manchuria 是主语，中心词是 expansion。",
      "marked the beginning of... 是谓语部分，用过去式说明历史事件。",
      "of its large-scale aggression against China 修饰 beginning，说明是什么的开始。",
    ],
  },
  {
    id: "0003",
    targetWord: "puppet state / real power",
    jpSentence:
      "In 1932, Japan established the puppet state of Manchukuo, placing the former Qing emperor Puyi at its head while real power remained in Japanese hands.",
    kanaSentence:
      "朗读提示：established /ɪˈstæblɪʃt/；puppet state /ˈpʌpɪt steɪt/；Manchukuo /mænˈtʃuːkwoʊ/；remained /rɪˈmeɪnd/。",
    cnTranslation: "1932年，日本建立伪满洲国，把清朝末代皇帝溥仪置于名义上的首脑位置，但实际权力仍掌握在日本人手中。",
    work: "近现代史英语",
    audioSrc: "/assets/audio/sentences/0003.wav",
    hint: {
      firstKana: "In 1932",
      difficultWordReading: "puppet state / at its head / remained",
      cnKeyword: "伪满洲国 / 溥仪 / 实权",
    },
    wordNotes: [
      "establish：建立、设立，历史叙述中常用 established。",
      "puppet state：傀儡政权、伪政权。",
      "former Qing emperor Puyi：清朝末代皇帝溥仪。",
      "real power remained in Japanese hands：实际权力仍在日本人手里。",
    ],
    grammarNotes: [
      "placing... 是现在分词短语，补充说明 Japan established Manchukuo 之后的安排。",
      "at its head：在它的首脑位置上，这里的 its 指 Manchukuo。",
      "while 引导对比：名义上由溥仪居首，实际权力却在日本人手中。",
    ],
  },
  {
    id: "0004",
    targetWord: "occupation / full-scale",
    jpSentence:
      "This occupation became the first major step in Japan's attempt to dominate China and East Asia, and it eventually expanded into the full-scale War of Resistance after 1937.",
    kanaSentence:
      "朗读提示：occupation /ˌɑːkjuˈpeɪʃən/；dominate /ˈdɑːmɪneɪt/；eventually /ɪˈventʃuəli/；full-scale /ˌfʊl ˈskeɪl/。",
    cnTranslation: "这次占领成为日本试图控制中国和东亚的第一个重大步骤，并最终在1937年后扩大为全面抗战。",
    work: "近现代史英语",
    audioSrc: "/assets/audio/sentences/0004.wav",
    hint: {
      firstKana: "This occupation",
      difficultWordReading: "dominate / eventually / full-scale",
      cnKeyword: "占领 / 控制东亚 / 全面抗战",
    },
    wordNotes: [
      "occupation：占领，也可以指被占领的状态或时期。",
      "attempt to do...：试图做某事。",
      "dominate：支配、控制。",
      "eventually expanded into...：最终扩大为……。",
      "War of Resistance：抗战，这里指中国人民抗日战争。",
    ],
    grammarNotes: [
      "became the first major step in...：成为……中的第一个重大步骤。",
      "Japan's attempt to dominate...：to dominate 解释 attempt 的具体内容。",
      "and 连接两个历史结果：先成为步骤，后来扩大为全面战争。",
    ],
  },
];

export const sentenceById = new Map(sentences.map((sentence) => [sentence.id, sentence]));
