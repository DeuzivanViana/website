/**
 * A small HTML rendition of the kind of image code2img exports: a Linux-style window in the
 * Nanquim theme over the "Dusk" gradient. Used as the code2img card's stage, since the tool
 * itself is a web app with no fixed screenshot.
 */

type TokenKind = "plain" | "keyword" | "type" | "function" | "string" | "number" | "decorator" | "property";

const tokenColor: Record<TokenKind, string> = {
  plain: "#D9D9D9",
  keyword: "#6EBAD7",
  type: "#D5B05F",
  function: "#6A90D0",
  string: "#A3C679",
  number: "#CD775C",
  decorator: "#A178C4",
  property: "#C85E60",
};

type Token = [TokenKind, string];

const lines: Token[][] = [
  [["keyword", "from"], ["plain", " dataclasses "], ["keyword", "import"], ["plain", " dataclass"]],
  [["keyword", "import"], ["plain", " math"]],
  [],
  [["decorator", "@dataclass"]],
  [["keyword", "class"], ["plain", " "], ["type", "Point"], ["plain", ":"]],
  [["plain", "    "], ["property", "x"], ["plain", ": "], ["type", "float"], ["plain", " = "], ["number", "0.0"]],
  [["plain", "    "], ["property", "y"], ["plain", ": "], ["type", "float"], ["plain", " = "], ["number", "0.0"]],
  [],
  [
    ["plain", "    "],
    ["keyword", "def"],
    ["plain", " "],
    ["function", "distance"],
    ["plain", "(self, other: "],
    ["string", '"Point"'],
    ["plain", ") -> "],
    ["type", "float"],
    ["plain", ":"],
  ],
  [
    ["plain", "        "],
    ["keyword", "return"],
    ["plain", " math."],
    ["function", "hypot"],
    ["plain", "(self."],
    ["property", "x"],
    ["plain", " - other."],
    ["property", "x"],
    ["plain", ", self."],
    ["property", "y"],
    ["plain", " - other."],
    ["property", "y"],
    ["plain", ")"],
  ],
];

export function CodeImagePreview() {
  return (
    <div
      role="img"
      aria-label="An example image made with code2img: Python code in a dark window over a purple gradient"
      className="w-full rounded-[10px] bg-[linear-gradient(135deg,#3a3f58,#6b5b7b,#c08b8b)] p-[clamp(18px,4vw,40px)] shadow-[0_30px_60px_#0008]"
    >
      <div aria-hidden="true" className="overflow-hidden rounded-xl border border-[#1C1E21] bg-[#0A0A0A] shadow-[0_20px_40px_#0007]">
        <div className="relative flex h-9 items-center justify-center bg-[#111213]">
          <span className="text-[12px] font-semibold text-[#D9D9D9]">main.py</span>
          <span className="absolute right-3 flex gap-1.5">
            <i className="size-3.5 rounded-full bg-[#D9D9D9]/15" />
            <i className="size-3.5 rounded-full bg-[#D9D9D9]/15" />
            <i className="size-3.5 rounded-full bg-[#D9D9D9]/15" />
          </span>
        </div>
        <pre className="overflow-hidden px-4 py-3.5 font-mono text-[clamp(9px,1.25vw,12.5px)] leading-[1.65]">
          {lines.map((tokens, i) => (
            <div key={i} className="flex whitespace-pre">
              <span className="w-6 shrink-0 text-right text-[#3A3D42] select-none">{i + 1}</span>
              <span className="pl-4">
                {tokens.map(([kind, text], j) => (
                  <span key={j} style={{ color: tokenColor[kind] }} className={kind === "decorator" ? "italic" : undefined}>
                    {text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
