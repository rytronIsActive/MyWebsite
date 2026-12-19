import { Fragment } from 'react';

// Decoration for the About section: faint, slowly scrolling source code
// in the languages from the CV. Purely visual: hidden from assistive technology.

const CODE = `// about.java
public class Ryan extends Engineer {
    private final String base = "Hong Kong";
    private final List<String> stack =
        List.of("Java", "Spring Boot", "React", "PyTorch");

    @Override
    public Result build(Idea idea) {
        var design = system.design(idea);   // SOLID first
        return ship(test(design));
    }
}

# train.py
model = YOLO("yolov8-seg.pt")
for epoch in range(12):
    loss = model.train(batch, fp16=True)
    print(f"epoch {epoch}: loss={loss:.4f}")

// App.jsx
export default function App() {
    const [cards, setCards] = useState([]);
    return <Story cards={cards} theme="code" />;
}

-- flights.sql
SELECT airline, COUNT(*) AS arrivals
FROM flights
WHERE origin = 'HKG' AND status = 'landed'
GROUP BY airline
ORDER BY arrivals DESC;

#!/bin/bash
for f in "$@"; do
    mv "$f" ~/.recycle_bin/ && echo "recycled $f"
done

@RestController
class OpportunityController {
    @GetMapping("/matches")
    List<Match> rank(@RequestParam String region) {
        return matcher.rank(region, weights);
    }
}`;

const KEYWORDS = new Set(
  'public private final class extends return var new for in def if else import export default function const let SELECT FROM WHERE AND GROUP BY ORDER AS DESC do done echo @Override @RestController @GetMapping @RequestParam'.split(
    ' ',
  ),
);
const TOKEN = /(\/\/.*|--.*|#.*|"[^"]*"|'[^']*'|@?\b[A-Za-z_]+\b|\b\d+(?:\.\d+)?\b)/g;

function highlight(line) {
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const [text] = m;
    if (m.index > last) parts.push([null, line.slice(last, m.index)]);
    let cls = null;
    if (/^(\/\/|--|#)/.test(text) && !/^#!/.test(text)) cls = 'cm';
    else if (/^["']/.test(text)) cls = 'st';
    else if (KEYWORDS.has(text)) cls = 'kw';
    else if (/^\d/.test(text)) cls = 'nu';
    else if (/^[A-Z]/.test(text)) cls = 'ty';
    parts.push([cls, text]);
    last = m.index + text.length;
  }
  if (last < line.length) parts.push([null, line.slice(last)]);
  return parts;
}

const LINES = CODE.split('\n').map(highlight);

function Block() {
  return (
    <pre className="code-bg__block">
      {LINES.map((parts, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <Fragment key={i}>
          <span className="code-bg__ln">{String(i + 1).padStart(2, ' ')}</span>
          {parts.map(([cls, text], j) =>
            cls ? (
              // eslint-disable-next-line react/no-array-index-key
              <span key={j} className={`code-bg__${cls}`}>
                {text}
              </span>
            ) : (
              text
            ),
          )}
          {'\n'}
        </Fragment>
      ))}
    </pre>
  );
}

export function CodeBackdrop({ kind = 'screen' }) {
  return (
    <div className={`code-bg code-bg--${kind}`} aria-hidden="true">
      <div className="code-bg__scroll">
        <Block />
        <Block />
      </div>
    </div>
  );
}
