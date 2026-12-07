import { Fragment } from "react";

const KEYWORDS =
  /\b(const|let|var|function|return|import|from|export|default|async|await|new|if|else|useEffect|useRef|useState|interface|type|SHALL|WHEN|THEN|IF|true|false|null)\b/g;

function highlight(text) {
  const tokens = text.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g);

  return tokens.map((token, index) => {
    if (/^["'`]/.test(token)) {
      return (
        <span key={index} className="tok-string">
          {token}
        </span>
      );
    }

    const pieces = token.split(KEYWORDS);
    return (
      <Fragment key={index}>
        {pieces.map((piece, i) =>
          i % 2 === 1 ? (
            <span key={i} className="tok-key">
              {piece}
            </span>
          ) : (
            <Fragment key={i}>{piece}</Fragment>
          )
        )}
      </Fragment>
    );
  });
}

export default function CodeBlock({ code, name }) {
  const lines = code.replace(/\n$/, "").split("\n");

  return (
    <div className="codeblock">
      <div className="codeblock__bar">
        <span className="dot dot--red" />
        <span className="dot dot--yellow" />
        <span className="dot dot--green" />
        <span className="codeblock__name">{name}</span>
      </div>
      <pre className="codeblock__pre">
        <code>
          {lines.map((line, index) => {
            const isHeading = /^#{1,6}\s/.test(line);
            const isComment = /^\s{0,2}(\/\/|\*)/.test(line) && !isHeading;

            return (
              <span
                className={`code-line ${isHeading ? "code-line--heading" : ""} ${
                  isComment ? "code-line--comment" : ""
                }`}
                key={index}
              >
                <span className="code-line__num">{index + 1}</span>
                <span className="code-line__text">
                  {line === "" ? " " : isHeading || isComment ? line : highlight(line)}
                </span>
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
