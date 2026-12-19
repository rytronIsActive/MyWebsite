import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { sections } from '../data/resume.js';
import { search, suggestions } from '../search.js';
import { ChevronDown, SearchIcon } from './Icons.jsx';

const sectionOptions = sections.map((section, sectionIndex) => ({
  key: `section-${section.id}`,
  kind: 'section',
  label: section.title,
  detail: section.blurb,
  sectionIndex,
  cardIndex: 0,
}));

/*
 * Page 2's "Type or search" box. Empty, the list shows the sections
 * (as in the sketch). Typing searches every card: try "PyTorch".
 */
export function SearchBox({ initialQuery = '', onSelect, onQueryChange }) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(Boolean(initialQuery));
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const id = useId();
  const listId = `${id}-list`;

  const options = useMemo(() => (query.trim() ? search(query) : sectionOptions), [query]);

  useEffect(() => {
    if (initialQuery) inputRef.current?.focus({ preventScroll: true });
  }, [initialQuery]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const updateQuery = (value) => {
    setQuery(value);
    setOpen(true);
    onQueryChange?.(value);
  };

  const choose = (option) => {
    if (!option) return;
    setOpen(false);
    onSelect(option);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      if (open && options[active]) {
        e.preventDefault();
        choose(options[active]);
      }
    } else if (e.key === 'Escape') {
      if (open) setOpen(false);
      else updateQuery('');
    }
  };

  const activeOption = open ? options[active] : null;

  return (
    <div className="search" ref={wrapRef}>
      <label className="sr-only" htmlFor={`${id}-input`}>
        Search my CV or pick a section
      </label>
      <div className="search__combo">
      <div className="search__field">
        <SearchIcon className="search__icon" />
        <input
          ref={inputRef}
          id={`${id}-input`}
          className="search__input"
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck="false"
          placeholder="Type or search, e.g. “PyTorch”"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeOption ? `${id}-${activeOption.key}` : undefined}
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className="search__toggle"
          aria-label={open ? 'Hide options' : 'Show sections'}
          aria-expanded={open}
          aria-controls={listId}
          data-open={open}
          onClick={() => {
            setOpen((o) => !o);
            inputRef.current?.focus({ preventScroll: true });
          }}
        >
          <ChevronDown />
        </button>
      </div>

      <ul className="search__list" id={listId} role="listbox" aria-label="Results" hidden={!open}>
        {options.map((option, i) => (
          <li
            key={option.key}
            id={`${id}-${option.key}`}
            role="option"
            aria-selected={i === active}
            className="search__opt"
            onPointerEnter={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(option)}
          >
            <span className="opt__label">
              {option.label}
              {option.kind === 'card' && <span className="opt__section">{option.section}</span>}
            </span>
            {option.detail && <span className="opt__detail">{option.detail}</span>}
          </li>
        ))}
        {options.length === 0 && (
          <li className="search__empty" role="presentation">
            Nothing for “{query.trim()}”. Try {suggestions.slice(0, 3).join(', ')}.
          </li>
        )}
      </ul>
      </div>

      <div className="search__hints">
        <span>Try</span>
        {suggestions.map((s) => (
          <button key={s} type="button" className="tag tag--hint" onClick={() => {
            updateQuery(s);
            inputRef.current?.focus({ preventScroll: true });
          }}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
