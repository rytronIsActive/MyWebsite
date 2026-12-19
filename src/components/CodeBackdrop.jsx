import { Fragment } from 'react';

// Code decoration for the About section: a scrolling code backdrop for the
// menu tile, and small editor panels for the cards. Both are purely visual
// and hidden from assistive technology.

const CODE = `// about.java
public class Ryan extends Engineer {
    private final String degree = "AI & CS, Edinburgh";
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
  'public private final class extends return var new for in def if else import export default function const let print enumerate SELECT FROM WHERE AND GROUP BY ORDER AS DESC COUNT do done echo @Override @RestController @GetMapping @RequestParam'.split(
    ' ',
  ),
);
const TOKEN = /(\/\/.*|--.*|#.*|f?"[^"]*"|'[^']*'|@?\b[A-Za-z_]+\b|\b\d+(?:\.\d+)?\b)/g;

function highlight(line) {
  const parts = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const [text] = m;
    if (m.index > last) parts.push([null, line.slice(last, m.index)]);
    let cls = null;
    if (/^(\/\/|--|#)/.test(text) && !/^#!/.test(text)) cls = 'cm';
    else if (/^f?["']/.test(text)) cls = 'st';
    else if (KEYWORDS.has(text) || line[m.index + text.length] === ':') cls = 'kw';
    else if (/^\d/.test(text)) cls = 'nu';
    else if (/^[A-Z]/.test(text)) cls = 'ty';
    parts.push([cls, text]);
    last = m.index + text.length;
  }
  if (last < line.length) parts.push([null, line.slice(last)]);
  return parts;
}

function Lines({ lines, className }) {
  return (
    <pre className={className}>
      {lines.map((parts, i) => (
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

const LINES = CODE.split('\n').map(highlight);

export function CodeBackdrop({ kind = 'screen' }) {
  return (
    <div className={`code-bg code-bg--${kind}`} aria-hidden="true">
      <div className="code-bg__scroll">
        <Lines lines={LINES} className="code-bg__block" />
        <Lines lines={LINES} className="code-bg__block" />
      </div>
    </div>
  );
}

// A small editor window: title bar with the file name, then the code.
export function CodePanel({ file, code }) {
  return (
    <div className="code-panel" aria-hidden="true">
      <div className="code-panel__bar">
        <span className="code-panel__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="code-panel__file">{file}</span>
      </div>
      <Lines lines={code.split('\n').map(highlight)} className="code-panel__code code-bg__block" />
    </div>
  );
}
