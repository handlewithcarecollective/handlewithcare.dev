const AUTHOR_SHOT = {
  href: "/images/dskrpt-author-editor.png",
  width: 2338,
  height: 2228,
};

const CARD_W = 440;
const CARD_Y = 24;
const PAD = 20;
const SHOT_W = CARD_W - PAD * 2;
const SHOT_H = Math.round((SHOT_W * AUTHOR_SHOT.height) / AUTHOR_SHOT.width);
const CARD_H = 76 + SHOT_H + PAD;
const CHIP_W = (CARD_W - PAD * 2 - 16) / 2;

const LINK_TOP = CARD_Y + CARD_H + 26;
const LINK_BOTTOM = LINK_TOP + 108;
const BACKEND_Y = LINK_BOTTOM + 26;
const BACKEND_H = 184;

const LOGO_HREF = "/images/react-prosemirror-logo.png";
const LOGO = 36;
const LOGO_GAP = 14;
const LOGO_Y = CARD_Y + 31 - LOGO / 2;
const TITLE_X_OFFSET = PAD + LOGO + LOGO_GAP;

const NON_SCALING = { vectorEffect: "non-scaling-stroke" } as const;

interface ViewCardProps {
  x: number;
  title: string;
  tag: string;
  role: string;
  specific: string;
  screenshot?: string;
}

function Chip({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={CHIP_W}
        height={36}
        fill="none"
        className="stroke-current"
        strokeWidth={1.5}
        {...NON_SCALING}
      />
      <text
        x={x + CHIP_W / 2}
        y={y + 24}
        textAnchor="middle"
        fontSize={16}
        className="font-body fill-current"
      >
        {children}
      </text>
    </g>
  );
}

function ViewCard({
  x,
  title,
  tag,
  role,
  specific,
  screenshot,
}: ViewCardProps) {
  return (
    <g>
      <rect
        x={x}
        y={CARD_Y}
        width={CARD_W}
        height={CARD_H}
        fill="none"
        className="stroke-current"
        strokeWidth={3}
        {...NON_SCALING}
      />
      <image
        href={LOGO_HREF}
        x={x + PAD}
        y={LOGO_Y}
        width={LOGO}
        height={LOGO}
      />
      <text
        x={x + TITLE_X_OFFSET}
        y={CARD_Y + 40}
        fontSize={26}
        className="font-headings fill-current"
      >
        {title}
      </text>
      <text
        x={x + CARD_W - PAD}
        y={CARD_Y + 40}
        textAnchor="end"
        fontSize={15}
        className="font-headings fill-gray"
      >
        {tag}
      </text>
      <line
        x1={x + PAD}
        y1={CARD_Y + 56}
        x2={x + CARD_W - PAD}
        y2={CARD_Y + 56}
        className="stroke-current"
        strokeWidth={1.5}
        {...NON_SCALING}
      />

      {screenshot ? (
        <image
          href={screenshot}
          x={x + PAD}
          y={CARD_Y + 76}
          width={SHOT_W}
          height={SHOT_H}
        />
      ) : (
        <>
          <text
            x={x + PAD}
            y={CARD_Y + 86}
            fontSize={17}
            className="font-body fill-gray"
          >
            {role}
          </text>

          <Chip x={x + PAD} y={CARD_Y + 106}>
            Highlights
          </Chip>
          <Chip x={x + PAD + CHIP_W + 16} y={CARD_Y + 106}>
            Flashcards
          </Chip>
          <Chip x={x + PAD} y={CARD_Y + 154}>
            Comments
          </Chip>
          <Chip x={x + PAD + CHIP_W + 16} y={CARD_Y + 154}>
            Mentions
          </Chip>

          <text
            x={x + PAD}
            y={CARD_Y + 216}
            fontSize={14}
            className="font-headings fill-current"
          >
            VIEW-SPECIFIC COMPONENT
          </text>
          <rect
            x={x + PAD}
            y={CARD_Y + 226}
            width={CARD_W - PAD * 2}
            height={44}
            fill="none"
            className="stroke-current"
            strokeWidth={2.5}
            {...NON_SCALING}
          />
          <text
            x={x + PAD + 16}
            y={CARD_Y + 254}
            fontSize={17}
            className="font-body fill-current"
          >
            {specific}
          </text>
        </>
      )}
    </g>
  );
}

function BackendBox({
  x,
  w,
  title,
  line,
  accent,
}: {
  x: number;
  w: number;
  title: string;
  line: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={BACKEND_Y + 76}
        width={w}
        height={84}
        fill="none"
        className={accent ? "stroke-orange" : "stroke-current"}
        strokeWidth={accent ? 2.5 : 1.5}
        {...NON_SCALING}
      />
      <text
        x={x + 20}
        y={BACKEND_Y + 110}
        fontSize={18}
        className="font-headings fill-current"
      >
        {title}
      </text>
      <text
        x={x + 20}
        y={BACKEND_Y + 138}
        fontSize={15}
        className="font-body fill-gray"
      >
        {line}
      </text>
    </g>
  );
}

function ArrowHead({
  x,
  y,
  dir,
  accent,
}: {
  x: number;
  y: number;
  dir: "up" | "down";
  accent?: boolean;
}) {
  const d =
    dir === "down"
      ? `M${x - 6} ${y - 10} L${x + 6} ${y - 10} L${x} ${y} Z`
      : `M${x - 6} ${y + 10} L${x + 6} ${y + 10} L${x} ${y} Z`;
  return <path d={d} className={accent ? "fill-orange" : "fill-current"} />;
}

export function ArchitectureDiagram() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 1000 ${BACKEND_Y + BACKEND_H + PAD + 4}`}
      role="img"
      aria-labelledby="dskrpt-architecture-title dskrpt-architecture-desc"
      className="w-full"
    >
      <title id="dskrpt-architecture-title">
        dskrpt textbook editor architecture
      </title>
      <desc id="dskrpt-architecture-desc">
        A student view and an author view, both built on one React ProseMirror
        editor, talk to a Django backend. The author view writes edits and
        subscribes to collaborative updates over long polling, pushed by Django
        Channels. The student view reads and writes annotations and mentions.
        Scheduled tasks consolidate updates into snapshots for version history.
      </desc>

      <ViewCard
        x={24}
        title="STUDENT VIEW"
        tag="VIEWER"
        role="Reads the document, adds annotations"
        specific="Quiz · interactive"
      />
      <ViewCard
        x={536}
        title="AUTHOR VIEW"
        tag="EDITOR"
        role="Writes the document, fills in answers"
        specific="Quiz · template for answers"
        screenshot={AUTHOR_SHOT.href}
      />

      {/*<line
        x1={500}
        y1={CARD_Y}
        x2={500}
        y2={CARD_Y + CARD_H}
        className="stroke-current"
        strokeWidth={3}
        {...NON_SCALING}
      />*/}
      <line
        x1={244}
        y1={LINK_TOP}
        x2={244}
        y2={LINK_BOTTOM}
        className="stroke-current"
        strokeWidth={3}
        {...NON_SCALING}
      />
      <ArrowHead x={244} y={LINK_TOP - 10} dir="up" />
      <ArrowHead x={244} y={LINK_BOTTOM + 10} dir="down" />
      <text
        x={224}
        y={LINK_TOP + 60}
        textAnchor="end"
        fontSize={17}
        className="font-body fill-current"
      >
        annotations &amp; mentions
      </text>

      <line
        x1={716}
        y1={LINK_BOTTOM}
        x2={716}
        y2={LINK_TOP}
        className="stroke-current"
        strokeWidth={3}
        {...NON_SCALING}
      />
      <ArrowHead x={716} y={LINK_TOP - 10} dir="up" />
      <text
        x={696}
        y={LINK_TOP + 60}
        textAnchor="end"
        fontSize={17}
        className="font-body fill-current"
      >
        edits
      </text>

      <line
        x1={796}
        y1={LINK_TOP}
        x2={796}
        y2={LINK_BOTTOM}
        className="stroke-orange"
        strokeWidth={3}
        {...NON_SCALING}
      />
      <ArrowHead x={796} y={LINK_BOTTOM + 10} dir="down" accent />
      <text
        x={816}
        y={LINK_TOP + 52}
        fontSize={17}
        className="font-body fill-current"
      >
        collaborative updates
      </text>
      <text
        x={816}
        y={LINK_TOP + 76}
        fontSize={17}
        className="font-body fill-current"
      >
        over long polling
      </text>

      <rect
        x={24}
        y={BACKEND_Y}
        width={952}
        height={BACKEND_H}
        fill="none"
        className="stroke-current"
        strokeWidth={3}
      />
      <text
        x={44}
        y={BACKEND_Y + 42}
        fontSize={26}
        className="font-headings fill-current"
      >
        DJANGO BACKEND
      </text>
      <rect
        x={826}
        y={BACKEND_Y + 14}
        width={130}
        height={34}
        fill="none"
        className="stroke-current"
        strokeWidth={1.5}
      />
      <text
        x={891}
        y={BACKEND_Y + 37}
        textAnchor="middle"
        fontSize={15}
        className="font-headings fill-current"
      >
        POSTGRES
      </text>
      <line
        x1={44}
        y1={BACKEND_Y + 58}
        x2={956}
        y2={BACKEND_Y + 58}
        className="stroke-current"
        strokeWidth={1.5}
      />

      <BackendBox
        x={44}
        w={300}
        title="DJANGO CHANNELS"
        line="notifies long-polling subscribers"
        accent
      />
      <BackendBox
        x={380}
        w={270}
        title="SCHEDULED TASKS"
        line="consolidate updates"
      />
      <line
        x1={650}
        y1={BACKEND_Y + 126}
        x2={676}
        y2={BACKEND_Y + 126}
        className="stroke-current"
        strokeWidth={3}
      />
      <path
        d={`M676 ${BACKEND_Y + 120} L686 ${BACKEND_Y + 126} L676 ${
          BACKEND_Y + 132
        } Z`}
        className="fill-current"
      />
      <BackendBox x={686} w={270} title="SNAPSHOTS" line="version history" />
    </svg>
  );
}
