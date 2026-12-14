import { Raw } from "@apacheli/jsx";
import { ExternalLink, Link } from "../components/markdown.jsx";
import icons from "./icons.jsx";

const isDevelopment = Bun.env.NODE_ENV === "development";

const dtf = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const FileCard = ({ file, icon }) => {
  const Icon = icons[icon];
  return (
    <a href={file.url.slice(0, -5)}>
      <h2>
        <Icon /> {file.meta.title}
      </h2>
      <p>
        <em>{file.meta.description}</em>
      </p>
      <p>
        <span class="card-tag">{file.meta.tag}</span>
        {file.meta.date ? ` \u2022 ${dtf.format(file.meta.date)}` : undefined}
      </p>
    </a>
  );
};

const ComponentEmbed = (ctx) => ({
  component: {
    type: 17,
    accent_color: 0x00c0ff,
    components: [
      {
        type: 9,
        components: [
          {
            type: 10,
            content: `# ${ctx.file.meta?.title ?? "No Title"}\n${ctx.file.meta?.description ?? ""}`,
          },
        ],
        accessory: {
          type: 11,
          media: {
            url: `${Bun.env.BLUEJAY_URL}/favicon.png`,
          },
        },
      },
      { type: 14 },
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 5,
            label: "Sponsor Me",
            url: "https://github.com/sponsors/apacheli",
          },
          {
            type: 2,
            style: 5,
            label: "My Discord",
            url: `${Bun.env.BLUEJAY_URL}/discord`,
          },
        ],
      },
    ],
  },
});

const CommonHead = ({ ctx, children }) => (
  <head>
    <meta charset="utf-8" />
    <title>{ctx.file.meta?.title ?? "No Title"} | apacheli</title>
    <link rel="stylesheet" href="/assets/index.css" />
    <link rel="icon" href="/favicon.png" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    {ctx.file.meta?.description ? <meta name="description" content={ctx.file.meta?.description} /> : undefined}
    <meta name="theme-color" content="#00c0ff" />
    <meta property="og:image" content={`${Bun.env.BLUEJAY_URL}/favicon.png`} />
    <meta property="og:type" content="rich" />
    <script id="discord:component-embed" type="application/json">
      <Raw>{JSON.stringify(ComponentEmbed(ctx))}</Raw>
    </script>
    {children}
  </head>
);

const CommonBody = ({ ctx, children }) => (
  <body>
    <div>
      <header class="common main-header">
        <a class="main-header-title" href="/">
          <icons.whirlybird />
          APACHELI
        </a>
        <input id="main-menu" type="checkbox" />
        <label for="main-menu">
          <icons.bars />
        </label>
        <nav>
          <label for="main-menu" class="off">
            <icons.x />
          </label>
          <ul>
            <li>
              <a href="/">HOME</a>
            </li>
            <li>
              <a href="/about">ABOUT</a>
            </li>
            <li>
              <a href="/blog">BLOG</a>
            </li>
            <li>
              <a href="/contact">CONTACT</a>
            </li>
          </ul>
        </nav>
      </header>
      {children}
      <footer class="common main-footer">
        <nav>
          <ul>
            <li>
              <Link href="mailto:contact@apache.li" data-tooltip="Contact">
                <icons.email />
              </Link>
            </li>
            <li>
              <Link href="https://github.com/sponsors/apacheli" data-tooltip="Sponsor Me &#10084;&#65039;">
                <icons.donate />
              </Link>
            </li>
            <li>
              <Link href="https://github.com/apacheli/apacheli.github.io" data-tooltip="Source">
                <icons.code />
              </Link>
            </li>
            <li>
              <Link href="/license" data-tooltip="&copy; 2022-present apacheli">
                <icons.copyright />
              </Link>
            </li>
          </ul>
        </nav>
        <nav>
          <ul>
            <li>
              <ExternalLink href="/github" data-tooltip="@apacheli on GitHub" style="--c:#0fbf3e">
                <icons.github />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="/discord" data-tooltip="@apacheli on Discord" style="--c:#5865f2">
                <icons.discord />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="/steam" data-tooltip="@apacheli on Steam" style="--c:#1a9fff">
                <icons.steam />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="/twitch" data-tooltip="@apachelitv on Twitch" style="--c:#9146ff">
                <icons.twitch />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href="/youtube" data-tooltip="@apacheli on YouTube" style="--c:#FF0033">
                <icons.youtube />
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
    {isDevelopment ? <script async src="/_bluejay/ws/client" /> : undefined}
    {ctx.file.meta.scripts?.map((src) => (
      <script src={src} type="module" />
    ))}
  </body>
);

export { CommonBody, CommonHead, dtf, FileCard, isDevelopment };
