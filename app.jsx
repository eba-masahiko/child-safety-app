const { useState, useEffect } = React;

// Simple local keyword-based fallback classifier
function localClassify(text){
  const t = text.toLowerCase();
  if(/kill|hurt|suicide|自殺|殺す|刺す|殴る/.test(t)) return 'emergency';
  if(/いじめ|bully|bullying/.test(t)) return 'school';
  if(/おや|親|mother|father|父|母/.test(t)) return 'family';
  return 'other';
}

// rinna stub: tries remote API, falls back to localClassify
async function classifyWithRinna(text){
  // NOTE: This is a stub. Replace URL and headers with real rinna API endpoint and key.
  try {
    const res = await fetch('/api/rinna/classify', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({text})
    });
    if(!res.ok) throw new Error('rinna fail');
    const j = await res.json();
    return j.category || localClassify(text);
  } catch(e){
    return localClassify(text);
  }
}

function App(){
  const [phase, setPhase] = useState('q');
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState(window.i18n ? window.i18n.lang : 'ja');
  useEffect(()=>{ window.i18n && window.i18n.load(lang); }, [lang]);

  async function onSubmit(e){
    e && e.preventDefault();
    setPhase('thinking');
    const cat = await classifyWithRinna(input);
    setResult({category:cat, text: input});
    setPhase('result');
  }

  function speak(text){
    if('speechSynthesis' in window){
      const u = new SpeechSynthesisUtterance(text);
      u.lang = (lang==='ja') ? 'ja-JP' : 'en-US';
      speechSynthesis.speak(u);
    } else alert('読み上げ未対応');
  }

  return (
    <div className="max-w-2xl mx-auto">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{window.i18n.t('title')}</h1>
        <div>
          <select value={lang} onChange={(e)=>setLang(e.target.value)} className="border px-2 py-1">
            <option value="ja">日本語</option>
            <option value="en">English</option>
          </select>
        </div>
      </header>

      {phase==='q' && (
        <form onSubmit={onSubmit} className="mt-6">
          <p className="mb-2">{window.i18n.t('question_prompt')}</p>
          <textarea value={input} onChange={(e)=>setInput(e.target.value)} rows="5" className="w-full border rounded p-2" placeholder="相談内容を入力してください / Please type your concern"></textarea>
          <div className="flex gap-2 mt-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">送信</button>
            <button type="button" className="bg-gray-200 px-4 py-2 rounded" onClick={()=>{ setInput(''); }}>クリア</button>
            <button type="button" className="bg-green-600 text-white px-4 py-2 rounded" onClick={()=>{
              // start speech recognition if available
              const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
              if(!SpeechRecognition){ alert('音声入力に未対応のブラウザです'); return; }
              const r = new SpeechRecognition();
              r.lang = (lang==='ja') ? 'ja-JP' : 'en-US';
              r.interimResults = false;
              r.onresult = (ev)=>{ setInput(ev.results[0][0].transcript); };
              r.onerror = ()=>{ alert('音声認識エラー'); };
              r.start();
            }}>音声入力</button>
          </div>
        </form>
      )}

      {phase==='thinking' && <p className="mt-4">解析中...</p>}

      {phase==='result' && result && (
        <section className="mt-6 p-4 border rounded">
          <h2 className="font-semibold">提案</h2>
          <p className="mt-2">判定カテゴリ: <strong>{result.category}</strong></p>
          <p className="mt-2">{ result.category==='emergency' ? window.i18n.t('suggest_police') : window.i18n.t('suggest_counsel') }</p>
          <div className="mt-4 flex gap-2">
            <button className="bg-red-600 text-white px-3 py-2 rounded" onClick={()=>{
              // telephone link for police example
              const police = 'tel:110';
              window.location.href = police;
            }}>警察に電話する</button>
            <button className="bg-yellow-600 px-3 py-2 rounded" onClick={()=>{
              // go to counselor (placeholder)
              alert('カウンセラー接続（雛形）');
            }}>カウンセラーに繋ぐ</button>
            <button className="bg-gray-200 px-3 py-2 rounded" onClick={()=>{ setPhase('q'); setInput(''); }}>戻る</button>
            <button className="bg-blue-500 text-white px-3 py-2 rounded" onClick={()=>speak(result.category==='emergency' ? window.i18n.t('suggest_police') : window.i18n.t('suggest_counsel'))}>読み上げ</button>
          </div>
        </section>
      )}

    </div>
  );
}

function render(){
  ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
}
window.renderApp = render;
// initial render after i18n loaded
if(window.i18n && window.i18n.data && Object.keys(window.i18n.data).length) render();
