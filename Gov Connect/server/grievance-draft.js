const capitalizePlace = value => value.trim().replace(/\b[a-z]/gi, c => c.toUpperCase());

function extractLocation(text) {
  const pin = text.match(/\b([a-z][a-z.-]*)\s+(\d{6})(?:\s+se\s+([a-z][a-z.-]*))?/i);
  if (pin) return [capitalizePlace(pin[1]), pin[3] && capitalizePlace(pin[3]), '(' + pin[2] + ')'].filter(Boolean).join(', ').replace(', (', ' (');
  const named = text.match(/(?:location\s*:\s*|\b(?:at|near|in)\s+)([a-z][a-z ,.-]{2,55}?)(?=\s+(?:for|since|has|is|and|se|mein)\b|[;.!?]|$)/i);
  return named ? capitalizePlace(named[1].replace(/,$/, '')) : '';
}

export function composeFormalGrievance(facts) {
  const raw = String(facts.issue || '').replace(/\\/g, '').trim();
  const text = raw.toLowerCase();
  const hi = facts.language === 'hi';
  const location = facts.location || extractLocation(raw);
  const duration = text.match(/\b(\d+)\s*(days?|din|दिन|हफ्ते|weeks?|haft[ae])\b/i);
  const unit = duration && /week|haft|हफ्त/.test(duration[2]) ? 'weeks' : 'days';
  const noAction = /no (?:action|response|repair)|nothing (?:has been|was|is) done|koi (?:action|karvahi|karyavahi).{0,12}(?:nhi|nah[ií]|नहीं)|(?:कोई|अब तक).{0,15}(?:कार्रवाई|कार्यवाही).{0,12}नहीं/.test(text);
  const street = /street.?lamp|street.?light|lamp.?post|street.?lighting|street bijli|स्ट्रीट लाइट|सड़क की बत्ती|गली की लाइट|पथ प्रकाश/.test(text);
  const broken = /broken|damaged|not working|not functioning|tut[ai]|toot|kharab|kharaab|टूट|खराब|बंद/.test(text);
  const topic = street ? 'light' : /pothole|road.{0,20}(?:damage|broken)|sadak|सड़क|गड्ढ/.test(text) ? 'road'
    : /garbage|kachra|kooda|waste|कचरा|सफाई/.test(text) ? 'waste'
    : /water|paani|pani|पानी|जल आपूर्ति|sewage|drain/.test(text) ? 'water'
    : /electric|bijli|बिजली/.test(text) ? 'power' : 'other';
  const labels = {
    light: ['Municipal Street Lighting Department', 'नगर निकाय का पथ प्रकाश विभाग', 'Street light repair', 'पथ प्रकाश की मरम्मत', 'utilities'],
    road: ['Local Public Works Department / Road Authority', 'स्थानीय सड़क प्राधिकरण', 'Road repair', 'सड़क की मरम्मत', 'infrastructure'],
    waste: ['Municipal Sanitation Department', 'नगर निकाय का सफाई विभाग', 'Waste collection and sanitation', 'कचरा और सफाई व्यवस्था', 'public_services'],
    water: ['Local Water Supply / Drainage Department', 'स्थानीय जल एवं जल निकासी विभाग', 'Water supply or drainage issue', 'जल आपूर्ति या जल निकासी की समस्या', 'utilities'],
    power: ['Local Electricity Distribution Utility', 'स्थानीय बिजली वितरण विभाग', 'Electricity service issue', 'बिजली सेवा की समस्या', 'utilities'],
    other: ['Concerned Grievance Officer', 'संबंधित शिकायत अधिकारी', 'Public service grievance', 'जन सेवा संबंधी शिकायत', 'public_services'],
  };
  const [department, departmentHi, subject, subjectHi, category] = labels[topic];
  const place = location ? (hi ? 'स्थान: ' : 'Location: ') + location : '';
  let body;
  if (topic === 'light' && broken) {
    body = hi
      ? 'मैं आपके ध्यान में क्षेत्र की पथ प्रकाश संबंधी समस्या लाना चाहता/चाहती हूँ। सड़क की लाइट क्षतिग्रस्त है और काम नहीं कर रही है।'
      : 'I wish to report a damaged street light that is currently non-functional.';
  } else if (topic !== 'other') {
    body = hi ? 'मैं आपके क्षेत्र में ' + subjectHi.toLowerCase() + ' के संबंध में शिकायत दर्ज करना चाहता/चाहती हूँ।'
      : 'I wish to report an issue concerning ' + subject.toLowerCase() + '.';
    if (broken && (topic === 'road' || topic === 'power')) body += hi ? ' संबंधित सुविधा क्षतिग्रस्त है या काम नहीं कर रही है।' : ' The affected service or infrastructure is not functioning as expected.';
  } else {
    body = hi ? 'मैं निम्न समस्या की सूचना देना चाहता/चाहती हूँ।\n' + raw
      : 'I wish to bring the following matter to your attention.\n' + raw;
  }
  if (duration) body += hi ? ' यह समस्या पिछले ' + duration[1] + (unit === 'weeks' ? ' सप्ताह' : ' दिनों') + ' से बनी हुई है।'
    : ' The issue has persisted for the past ' + duration[1] + ' ' + unit + '.';
  if (noAction) body += hi ? ' अब तक इस संबंध में कोई कार्रवाई नहीं हुई है।' : ' No corrective action has been taken so far.';
  if (facts.when && !duration) body += '\n' + (hi ? 'अवधि: ' : 'Date or duration: ') + facts.when;
  if (facts.impact) body += '\n' + (hi ? 'प्रभाव: ' : 'Impact: ') + facts.impact;
  if (facts.previous) body += '\n' + (hi ? 'पिछली शिकायत: ' : 'Previous complaint: ') + facts.previous;
  const request = facts.request || (topic === 'light'
    ? (hi ? 'कृपया संबंधित लाइट का निरीक्षण कर उसकी शीघ्र मरम्मत करवाएँ।' : 'I request that the street light be inspected and repaired at the earliest.')
    : (hi ? 'कृपया समस्या की जाँच कर उचित कार्रवाई करें।' : 'I request that the matter be inspected and appropriate corrective action be taken.'));
  const draft = hi
    ? ['सेवा में,', departmentHi, '', 'विषय: ' + subjectHi + (location ? ' - ' + location : ''), '', 'महोदय/महोदया,', '', body, place, '', request, 'कृपया की गई कार्रवाई की जानकारी प्रदान करें।', '', 'सादर,', '[आपका नाम]', '[तारीख]'].filter(x => x !== undefined).join('\n')
    : ['To,', 'The Concerned Officer,', department, '', 'Subject: ' + subject + (location ? ' - ' + location : ''), '', 'Respected Sir/Madam,', '', body, place, '', request, 'Kindly inform me of the action taken.', '', 'Yours faithfully,', '[Your name]', '[Date]'].join('\n');
  return { draft, department, category, title: subject + (location ? ' - ' + location : '') };
}
