import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


function LearnPage({ word, studentNameZh, studentNameEn, wordsToday }) {
  const navigate = useNavigate();
  // Guard: if not initialized, redirect to setup
  useEffect(() => {
    if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0) {
      navigate("/", { replace: true });
    }
  }, [studentNameZh, studentNameEn, wordsToday, navigate]);
  if (!studentNameZh || !studentNameEn || !wordsToday || !Array.isArray(wordsToday) || wordsToday.length === 0) return null;


  useEffect(() => {
    const synth = window.speechSynthesis;
    synth.cancel();
    let cancelled = false;
    let voices = synth.getVoices();
    if (!voices.length) {
      window.speechSynthesis.onvoiceschanged = () => {
        voices = synth.getVoices();
      };
    }
    const getEnglishTeenGirlVoice = () => {
      const vs = synth.getVoices();
      // 调试输出所有英文语音
      console.log('可用英文语音:', vs.filter(v => v.lang && v.lang.toLowerCase().startsWith('en')));
      // 优先 Google US English 女声
      let v = vs.find(v => v.name && v.name.toLowerCase().includes('google us english') && v.lang && v.lang.toLowerCase().startsWith('en') && v.gender === 'female');
      if (v) return v;
      // 其次 Samantha（苹果美音女声）
      v = vs.find(v => v.name && v.name.toLowerCase() === 'samantha' && v.lang && v.lang.toLowerCase().startsWith('en') && v.gender === 'female');
      if (v) return v;
      // 其次名字带 girl/child/teen/young 的美音女声
      v = vs.find(v => v.lang && v.lang.toLowerCase().startsWith('en') && v.gender === 'female' && v.name && (
        v.name.toLowerCase().includes('girl') ||
        v.name.toLowerCase().includes('child') ||
        v.name.toLowerCase().includes('teen') ||
        v.name.toLowerCase().includes('young')
      ));
      if (v) return v;
      // 其次 en-US 且女声
      v = vs.find(v => v.lang && v.lang.toLowerCase() === 'en-us' && v.gender === 'female');
      if (v) return v;
      // fallback: 第一个英文女声
      v = vs.find(v => v.lang && v.lang.toLowerCase().startsWith('en') && v.gender === 'female');
      if (v) return v;
      // fallback: 第一个英文语音
      return vs.find(v => v.lang && v.lang.toLowerCase().startsWith('en')) || null;
    };
    const voice = getEnglishTeenGirlVoice();

    function speakAsync(text, opts = {}) {
      return new Promise((resolve) => {
        if (cancelled) return resolve();
        const u = new window.SpeechSynthesisUtterance(text);
        if (voice) u.voice = voice;
        u.rate = opts.rate ?? 0.85; // 更快更自然
        u.pitch = opts.pitch ?? 1.0;
        u.volume = opts.volume ?? 1.0;
        u.onend = () => resolve();
        synth.speak(u);
      });
    }
    function wait(ms) {
      return new Promise(res => setTimeout(res, ms));
    }

    (async () => {
      if (!word.term) return;
      for (let i = 0; i < 3; i++) {
        if (cancelled) return;
        await speakAsync(word.term, { rate: 0.5 });
        if (i < 2) await wait(900);
      }
      if (word.sentence_en) {
        await wait(1200);
        for (let i = 0; i < 2; i++) {
          if (cancelled) return;
          await speakAsync(word.sentence_en, { rate: 0.5 });
          if (i < 1) await wait(1000);
        }
      }
    })();

    return () => {
      cancelled = true;
      synth.cancel();
    };
  }, [word.term, word.sentence_en]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <h1 style={{ fontSize: '48px' }}>{word.term}</h1>
      <div style={{ fontSize: '40px', color: 'black', marginTop: '12px', marginBottom: '18px', minHeight: '48px' }}>
        {word.meaning_zh ? word.meaning_zh : '（暂无中文释义）'}
      </div>
      <p style={{ fontSize: '24px' }}>Sentence: {word.sentence_en || '—'}</p>
      {word.sentence_zh && <p style={{ fontSize: '28px', color: 'gray' }}>{word.sentence_zh}</p>}
      <button type="button" style={{ fontSize: '24px', padding: '12px 28px' }} onClick={() => navigate('/copy2')}>开始拼写</button>
    </div>
  );
}

export default LearnPage;