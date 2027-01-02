import { existsSync } from "fs";

import {
  Document,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { publicAssetPath } from "@/lib/audits/pdf/assets";
import {
  ACCENT,
  CRITICAL,
  INK,
  LINE,
  MUTED,
  WHITE,
  pdfStyles,
} from "@/components/pages/audits/pdf/styles";

const FAINT = "#8a9a9f";

const styles = StyleSheet.create({
  page: {
    ...pdfStyles.page,
    backgroundColor: "#FAFAF8",
  },
  header: pdfStyles.header,
  footer: pdfStyles.footer,
  h1: {
    fontSize: 20,
    fontWeight: 500,
    letterSpacing: -0.4,
    lineHeight: 1.25,
    color: INK,
  },
  h2: {
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: -0.2,
    marginBottom: 8,
    color: INK,
  },
  body: {
    fontSize: 10,
    lineHeight: 1.55,
    color: MUTED,
    marginBottom: 8,
  },
  small: {
    fontSize: 8.5,
    lineHeight: 1.45,
    color: MUTED,
  },
  label: pdfStyles.label,
  card: {
    borderWidth: 1,
    borderColor: LINE,
    backgroundColor: WHITE,
    padding: 10,
    marginTop: 8,
  },
  quote: {
    borderLeftWidth: 2,
    borderLeftColor: ACCENT,
    paddingLeft: 10,
    marginTop: 8,
    marginBottom: 10,
  },
  caption: {
    marginTop: 4,
    marginBottom: 8,
    fontSize: 8,
    color: MUTED,
    lineHeight: 1.4,
  },
  barTrack: {
    height: 6,
    backgroundColor: "#e4ecee",
    flexGrow: 1,
  },
});

function assetSrc(src: string) {
  const resolved = publicAssetPath(src);
  return existsSync(resolved) ? resolved : null;
}

function PdfHeader() {
  return (
    <View style={styles.header} fixed>
      <Text style={{ fontSize: 9, fontWeight: 600, color: ACCENT }}>
        Dodox · Private brief
      </Text>
      <Text style={{ fontSize: 8, color: FAINT }}>Owsho marketplace</Text>
    </View>
  );
}

function PdfFooter() {
  return (
    <View style={styles.footer} fixed>
      <Text style={{ fontSize: 7, color: FAINT }}>
        Private · prepared for Yash Vyas · not for redistribution
      </Text>
      <Text
        style={{ fontSize: 7, color: FAINT }}
        render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
      />
    </View>
  );
}

function BarRow({
  label,
  countLabel,
  share,
  highlight = false,
}: {
  label: string;
  countLabel: string;
  share: number;
  highlight?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 6,
        backgroundColor: highlight ? "#fdf2f2" : undefined,
        padding: highlight ? 4 : 0,
      }}
    >
      <Text
        style={{
          width: 168,
          fontSize: 8.5,
          fontWeight: 500,
          color: highlight ? CRITICAL : INK,
        }}
      >
        {label}
      </Text>
      <View style={styles.barTrack}>
        <View
          style={{
            height: 6,
            width: `${Math.max(share * 100, share === 0 ? 0 : 2)}%`,
            backgroundColor: highlight ? CRITICAL : ACCENT,
          }}
        />
      </View>
      <Text
        style={{
          width: 36,
          textAlign: "right",
          fontSize: 8.5,
          color: highlight ? CRITICAL : MUTED,
        }}
      >
        {countLabel}
      </Text>
    </View>
  );
}

function Shot({
  src,
  caption,
  width,
  height,
}: {
  src: string;
  caption: string;
  width: number;
  height: number;
}) {
  const resolved = assetSrc(src);
  if (!resolved) return null;
  const maxWidth = 500;
  const maxHeight = 640;
  const scale = Math.min(maxWidth / width, maxHeight / height, 1);
  return (
    <View wrap={false} break>
      {/* eslint-disable-next-line jsx-a11y/alt-text -- @react-pdf/renderer Image */}
      <Image
        src={resolved}
        style={{
          width: width * scale,
          height: height * scale,
          alignSelf: "center",
          marginTop: 8,
        }}
      />
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const NAMING = [
  { label: "ChatGPT", countLabel: "1 of 18", share: 1 / 18 },
  { label: "Gemini", countLabel: "1 of 6", share: 1 / 6 },
  { label: "Perplexity", countLabel: "1 of 6", share: 1 / 6 },
] as const;

const GUJARAT = [
  { label: "Furtilo", countLabel: "2 of 3", share: 2 / 3 },
  { label: "Routo", countLabel: "2 of 3", share: 2 / 3 },
  { label: "Mytro", countLabel: "2 of 3", share: 2 / 3 },
  { label: "Blinkit", countLabel: "1 of 3", share: 1 / 3 },
  { label: "ONDC", countLabel: "1 of 3", share: 1 / 3 },
  { label: "Owsho", countLabel: "0 of 3", share: 0, highlight: true },
] as const;

const LINKS = [
  {
    label:
      "NDTV Profit, Furtilo seed funding and its Gujarat towns, cited by ChatGPT",
    href: "https://www.ndtvprofit.com/business/furtilo-raises-seed-funding-to-deliver-from-local-shops-in-500-small-towns-12216112",
  },
  {
    label:
      'Furtilo homepage, "a delivery app made for small towns", cited by Gemini',
    href: "https://furtilo.com/",
  },
  {
    label:
      "Routo homepage, local vendors across Surat, cited by Gemini and Perplexity",
    href: "https://routohere.com/",
  },
  {
    label: "Dark store tracker for Gujarat, cited by Perplexity",
    href: "https://darkstoretracker.com/states/gujarat/",
  },
] as const;

const GUJARAT_CAPTION =
  '"best hyperlocal delivery app for local stores in Gujarat", 2 Jan 2027. Each engine names apps tied to a Gujarat city or to small towns. None names Owsho.';

const ORIGINAL_CAPTION =
  "The original question, 2 Jan 2027. Perplexity and Gemini name Owsho. ChatGPT names ONDC seller apps.";

export function OwshoBriefPdf() {
  return (
    <Document
      title="Dodox Private Brief for Owsho"
      author="Dodox"
      subject="Private AI visibility brief for Yash Vyas at Owsho marketplace"
    >
      <Page size="A4" style={styles.page}>
        <PdfHeader />
        <PdfFooter />

        <Text style={styles.label}>
          Private brief for Yash Vyas, Owsho marketplace. 2 January 2027.
        </Text>
        <Text style={{ ...styles.h1, marginTop: 10 }}>
          AI can already find Owsho by its promise. It does not find Owsho in
          Gujarat.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 16 }}>
          AI knows what Owsho promises. It does not know where Owsho delivers.
        </Text>
        <Text style={styles.body}>
          On “best zero commission marketplace for local shops in India”, the
          question from our LinkedIn message, Perplexity named Owsho as the first
          hyperlocal option and suggested shop owners “list on one hyperlocal
          app for nearby customers (Owsho or ShopQ)”. Gemini named Owsho too, and
          cited your homepage. Your promise is clear enough that two engines
          repeat it.
        </Text>
        <Text style={styles.body}>
          Now ask the same engines about your home state. On “best hyperlocal
          delivery app for local stores in Gujarat”, none of the three named
          Owsho. ChatGPT put Furtilo first, “best for smaller Gujarat towns”.
          Gemini named Routo for Surat, Mytro for Gandhinagar and Ahmedabad, and
          Furtilo for smaller Gujarat towns. Perplexity opened with Blinkit and
          then named Mytro, Routo and Dropit.
        </Text>
        <Text style={styles.body}>
          The difference is in what each answer is built from. For the promise,
          Gemini and Perplexity cited your own pages, which state it clearly. For
          Gujarat, they read pages that tie a delivery app to a place: Furtilo’s
          site and its funding coverage, which names its Gujarat towns, Lunawada
          and Santrampur, and the sites of Routo and Mytro, which name their
          cities. Owsho’s own pages describe the promise, the categories and
          delivery in minutes, but they do not state which towns Owsho is live
          in. Owsho already has the positioning AI can repeat. The opportunity is
          to connect that positioning to the towns where you want more sellers.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 10 }}>Where you already stand</Text>
        <View style={styles.card} wrap={false}>
          {NAMING.map((bar) => (
            <BarRow key={bar.label} {...bar} />
          ))}
          <Text style={{ ...styles.small, marginTop: 6 }}>
            “best hyperlocal delivery app for local stores in Gujarat”: 0 of 3.
            Owsho: not named on any engine
          </Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          1. ChatGPT named Owsho in 1 of 18 questions from shop owners and
          shoppers. That was “app for local shops to sell groceries, fashion and
          electronics online in one place”, where it listed Owsho first among
          four existing apps with a similar idea.
        </Text>
        <Text style={styles.body}>
          2. Gemini named Owsho in 1 of 6 questions: the original zero commission
          question, where it placed Owsho after FRQ and OrderHaven and cited your
          homepage.
        </Text>
        <Text style={styles.body}>
          3. Perplexity named Owsho in 1 of 6 questions: the same original
          question, where Owsho was the first hyperlocal option and part of its
          practical recommendation.
        </Text>
        <Text style={styles.body}>
          Across all three engines, Owsho was named only when the question used
          the words of your promise or your categories. On questions about
          Gujarat, tier 3 towns, kirana stores and shoppers ordering nearby, no
          engine named Owsho.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }}>
          Gujarat: the local shortlist that leaves Owsho out
        </Text>
        <View style={styles.quote}>
          <Text style={{ fontSize: 13, fontWeight: 500, color: INK }}>
            “best hyperlocal delivery app for local stores in Gujarat”
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Named in the answer</Text>
          <View style={{ marginTop: 8 }}>
            {GUJARAT.map((bar) => (
              <BarRow key={bar.label} {...bar} />
            ))}
          </View>
          <Text style={styles.small}>Owsho: not named on any engine</Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          ChatGPT: Furtilo first, “best for smaller Gujarat towns”, then ONDC,
          uEngage and Shiprocket. Gemini: Routo (Surat) first, then Mytro
          (Gandhinagar and Ahmedabad), Furtilo (smaller Gujarat towns) and SendMe
          (Vapi). Perplexity: Blinkit first, then Zepto, Instamart and JioMart,
          then Mytro, Routo and Dropit as regional options.
        </Text>

        <Shot
          src="/r/owsho/chatgpt-08.png"
          caption={GUJARAT_CAPTION}
          width={890}
          height={2504}
        />
        <Shot
          src="/r/owsho/gemini-08.png"
          caption={GUJARAT_CAPTION}
          width={520}
          height={960}
        />
        <Shot
          src="/r/owsho/perplexity-08.png"
          caption={GUJARAT_CAPTION}
          width={1920}
          height={1200}
        />

        <Text style={styles.body}>
          ChatGPT described Furtilo as having “zero order commission,
          subscription model” and a “reported presence in Gujarat towns”, and
          linked NDTV Profit’s funding story. That story calls Furtilo “a zero
          commission delivery app that brings food from restaurants and all kinds
          of products from neighbourhood shops for Tier 3 and Tier 4 towns” and
          lists Lunawada and Santrampur among its Gujarat towns. Gemini cited
          furtilo.com, which says “Furtilo is a delivery app made for small
          towns”, and cited routohere.com and mytro.in, which name Surat,
          Gandhinagar and Ahmedabad. Perplexity built its Gujarat answer around a
          tracker of Blinkit dark stores by city, then cited mytro.in and
          routohere.com for the regional options.
        </Text>
        <Text style={styles.body}>
          This matters because every shop Owsho signs up adds products for nearby
          customers, and those customers give the next shop a reason to join.
          Furtilo is the closest model to yours, and the pages AI read describe
          it town by town. In these three answers, a Gujarat shop owner looking
          for a platform to get orders and delivery would hear about those
          competitors before Owsho.
        </Text>
        {LINKS.map((item) => (
          <Link
            key={item.href}
            src={item.href}
            style={{
              fontSize: 9,
              color: ACCENT,
              marginBottom: 4,
              textDecoration: "underline",
            }}
          >
            {item.label}
          </Link>
        ))}

        <Text style={{ ...styles.h2, marginTop: 16 }} minPresenceAhead={72}>
          The same pattern on small town and shop owner questions
        </Text>
        <Text style={styles.body}>
          On “best platform for local retailers in tier 3 towns to sell online”,
          no engine named Owsho. ChatGPT and Gemini both started with WhatsApp
          Business, and Perplexity started with Meesho. On “how can a kirana
          store compete with Blinkit and Zepto”, all three suggested WhatsApp and
          other ways to take orders directly, and none named Owsho. On “best app
          for small shop owners to get online orders and home delivery in my
          city”, ChatGPT assumed Mumbai and Gemini and Perplexity leaned on
          Ghaziabad sources, and none named Owsho.
        </Text>
        <Text style={styles.body}>
          On “best zero commission marketplace for local shops in India”, ChatGPT
          answered with ONDC seller apps: Saanjha, which it called the “best zero
          fee option”, then Kaarobari, Mystore and FRQ.
        </Text>

        <Shot
          src="/r/owsho/chatgpt-01.png"
          caption={ORIGINAL_CAPTION}
          width={820}
          height={2597}
        />
        <Shot
          src="/r/owsho/gemini-01.png"
          caption={ORIGINAL_CAPTION}
          width={600}
          height={1005}
        />
        <Shot
          src="/r/owsho/perplexity-01.png"
          caption={ORIGINAL_CAPTION}
          width={1920}
          height={1200}
        />

        <Text style={{ ...styles.h2, marginTop: 8 }} minPresenceAhead={72}>
          What Owsho does well, and why others still get named
        </Text>
        <Text style={styles.body}>
          What Owsho does well: a clear promise to shop owners, zero commission
          and a subscription instead. One app for groceries, fashion, electronics
          and services. Its own delivery fleet, delivering in minutes. And a
          founder who ran a mobile shop in Deesa for about six years, so the
          product is built from the shop counter. Perplexity already lists Owsho
          as its first hyperlocal option for the zero commission question.
        </Text>
        <Text style={styles.body}>
          What the named competitors do differently: Saanjha, Kaarobari and
          Mystore are ONDC seller apps. They list a shop’s products on buyer apps
          across the network, and they do not run a shared local marketplace with
          their own delivery fleet in the shop’s town. Kaarobari charges a 2% fee
          on delivered orders, and Mystore’s paid plans carry a transaction fee.
          FRQ, OrderHaven and Digi Dukaan give a shop its own storefront or
          ordering link, and the shop still brings its own customers. Routo
          describes itself as low commission and serves Surat. Mytro focuses on
          food and groceries in Gandhinagar and Ahmedabad.
        </Text>
        <Text style={styles.body}>
          Why they still get named: each one has pages that answer the exact
          question in plain words. Saanjha’s page says “Sell on ONDC with zero
          fees”. FRQ publishes a guide to free online marketplaces for Indian
          shop sellers, and both ChatGPT and Gemini cited it. Furtilo has funding
          coverage that names its model and its towns. Being named is less about
          who has the better model, and more about which pages tie a name to the
          question and the place.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }} minPresenceAhead={72}>
          What Dodox would do
        </Text>
        <Text style={styles.body}>
          Dodox would take on the ongoing work of getting Owsho into the sources
          AI uses, starting with the Gujarat towns where you want more sellers.
        </Text>
        <Text style={styles.body}>
          1. Pick the towns and the sellers. We would agree with you on the first
          towns and the types of shops you want to add, and track what shop
          owners in those places ask AI.
        </Text>
        <Text style={styles.body}>
          2. Get Owsho described locally. We would identify the regional
          publications, app comparisons and seller guides that AI cites for those
          questions, and work to get Owsho included in them. The same description
          would run through your own pages and app listings: a zero commission
          local marketplace with its own delivery, built for small towns.
        </Text>
        <Text style={styles.body}>
          3. Close the ChatGPT gap. Gemini and Perplexity already name Owsho for
          the zero commission question. We would use the sources behind those
          answers, and FRQ’s comparison guide that ChatGPT cited, to work toward
          the same recognition on ChatGPT.
        </Text>
        <Text style={styles.body}>
          4. Track each expansion. We would rerun the same questions on ChatGPT,
          Gemini and Perplexity against this baseline, and compare changes with
          seller signups and referral traffic from AI in each town. When you
          enter a new town, we would repeat the process there.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 16 }} minPresenceAhead={72}>
          Three things only your team knows
        </Text>
        <Text style={styles.body}>
          1. Which towns is Owsho live in today, and which towns come next?
        </Text>
        <Text style={styles.body}>
          2. Is signing up more shops, or winning more customer orders, the
          priority for the next six months?
        </Text>
        <Text style={styles.body}>
          3. When a shop owner compares Owsho with Furtilo or an ONDC seller app,
          what difference do you most want them to hear?
        </Text>
        <Text style={styles.body}>
          Bring these to a 10 minute call. That is enough to settle them and
          choose what to work on first. Book a quick chat at
          cal.com/dodox/quick-chat.
        </Text>
        <Text style={{ fontSize: 10, fontWeight: 500, color: INK, marginTop: 4 }}>
          Rudra Narayan Ghosh, Dodox
        </Text>

        <Text style={{ ...styles.small, marginTop: 16 }}>
          18 questions from shop owners and shoppers, none naming Owsho, asked on
          ChatGPT while logged out on 2 January 2027. Six of those questions were
          also asked on Gemini and Perplexity. AI answers can change between
          runs.
        </Text>
      </Page>
    </Document>
  );
}
