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
  tableHeader: {
    backgroundColor: INK,
    flexDirection: "row",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: LINE,
  },
  cell: {
    padding: 5,
    fontSize: 7.5,
    lineHeight: 1.35,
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
      <Text style={{ fontSize: 8, color: FAINT }}>
        SugarCARE Clinics (Preventify)
      </Text>
    </View>
  );
}

function PdfFooter() {
  return (
    <View style={styles.footer} fixed>
      <Text style={{ fontSize: 7, color: FAINT }}>
        Private · prepared for Nirmal Nr · not for redistribution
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
  { label: "ChatGPT", countLabel: "6 of 18", share: 6 / 18 },
  { label: "Gemini", countLabel: "2 of 6", share: 2 / 6 },
  { label: "Perplexity", countLabel: "3 of 6", share: 3 / 6 },
] as const;

const MONEY = [
  { label: "ThyroDiab Clinic", countLabel: "4 of 4", share: 1 },
  { label: "CataLife Health Care", countLabel: "3 of 4", share: 0.75 },
  {
    label: "Malabar Polyclinic & Diabetic Centre",
    countLabel: "3 of 4",
    share: 0.75,
  },
  { label: "Moulana Hospital", countLabel: "2 of 4", share: 0.5 },
  { label: "KIMS Alshifa Hospital", countLabel: "2 of 4", share: 0.5 },
  {
    label: "Al Salam Hospital & Diabetes Centre",
    countLabel: "1 of 4",
    share: 0.25,
  },
  { label: "Aster MIMS Kottakkal", countLabel: "1 of 4", share: 0.25 },
  {
    label: "City Polyclinic & Diabetic Centre",
    countLabel: "1 of 4",
    share: 0.25,
  },
  {
    label: "SugarCARE Clinics (Preventify)",
    countLabel: "0 of 4",
    share: 0,
    highlight: true,
  },
] as const;

const GULF_ROWS = [
  {
    question:
      "How can I manage my parents diabetes in Kerala from the Gulf",
    chatgpt:
      "Not named. WhatsApp, Google Sheets, government schemes, eSanjeevani",
    gemini:
      "Cited your Gulf parents post first, as a source, not a recommendation",
    perplexity:
      "Named near the end, the first private clinic in the answer",
  },
  {
    question:
      "Diabetes clinic in Malappuram that gives updates to family abroad",
    chatgpt:
      "Not named. Dr Nizab's Healthcare, ThyroDiab Clinic, Aster, Malabar Polyclinic",
    gemini: "Not named. ThyroDiab Clinic, KIMS Alshifa, Moulana Hospital",
    perplexity: "First name in the answer",
  },
  {
    question:
      "Best diabetes care for elderly parents in Kerala while I work in Dubai",
    chatgpt: "Not named. Jothydev's, Dr Mohan's, Aster@Home, home care",
    gemini: "Not named. Right Health, iCare and other home care services",
    perplexity:
      "Not named. Jothydev's, EverNest Care, Presenza and other home care services",
  },
] as const;

const LINKS = [
  {
    label:
      "Dr Vishnu Radhakrishnan profile on threebestrated.in, cited by ChatGPT",
    href: "https://threebestrated.in/dr-vishnu-radhakrishnan-mbbs-md-dnb-dm-endocrinologists-malappuram-kl-rxAY7",
  },
  {
    label:
      "Diabetologist doctors in Malappuram on Justdial, cited by Gemini and Perplexity",
    href: "https://www.justdial.com/Malappuram/Diabetologist-Doctors/nct-10892682",
  },
  {
    label: "Diabetologists in Malappuram on Practo, cited by Gemini and Perplexity",
    href: "https://www.practo.com/malappuram/diabetologist",
  },
] as const;

const GULF_CAPTION =
  "Gulf family questions, 1 Jan 2027. Gemini cites your post, Perplexity names you, ChatGPT does not.";

const MONEY_CAPTION =
  '"best diabetes clinic in Malappuram", 1 Jan 2027. Each engine builds its list around a named specialist.';

export function PreventifyBriefPdf() {
  return (
    <Document
      title="Dodox Private Brief for SugarCARE Clinics (Preventify)"
      author="Dodox"
      subject="Private AI visibility brief for Nirmal Nr at SugarCARE Clinics (Preventify)"
    >
      <Page size="A4" style={styles.page}>
        <PdfHeader />
        <PdfFooter />

        <Text style={styles.label}>
          Private brief for Nirmal Nr, SugarCARE Clinics (Preventify). 1 January
          2027.
        </Text>
        <Text style={{ ...styles.h1, marginTop: 10 }}>
          Your Gulf families already ask AI who will look after their parents. No
          clinic owns that answer yet.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 16 }}>
          The buyer who cannot walk in is asking AI, and ChatGPT never names you
        </Text>
        <Text style={styles.body}>
          Your blog says it plainly: “Many of our patients’ children live in the
          Gulf.” A son in Dubai cannot visit three clinics in Malappuram before
          choosing one. He asks AI. That makes families abroad one of the buyers
          most likely to meet SugarCARE Clinics (Preventify) through an AI answer
          first.
        </Text>
        <Text style={styles.body}>
          We asked ChatGPT, Gemini and Perplexity three questions those families
          ask. ChatGPT named SugarCARE in none of its three answers. It answered
          with WhatsApp, Google Sheets, Kerala government schemes, eSanjeevani,
          and big names such as Jothydev’s, Dr Mohan’s and Aster@Home. On “best
          diabetes care for elderly parents in Kerala while I work in Dubai”, no
          engine named you, and home nursing services filled the answer.
        </Text>
        <Text style={styles.body}>
          Yet one post already works. On “how can I manage my parents diabetes in
          Kerala from the Gulf”, Gemini cited your Gulf parents post as its first
          source. Perplexity named SugarCARE on that question, as the first
          private clinic in its answer, and opened its answer to “diabetes clinic
          in Malappuram that gives updates to family abroad” with SugarCARE. Two
          engines already pick you up for these families. ChatGPT does not yet.
        </Text>
        <Text style={styles.body}>
          Watch the 90 to 120 second walkthrough. Opens in a new tab from the
          online brief.
        </Text>

        <View style={{ marginTop: 6 }}>
          <View style={styles.tableHeader}>
            <Text style={{ ...styles.cell, width: "28%", color: WHITE }}>
              Question
            </Text>
            <Text style={{ ...styles.cell, width: "24%", color: WHITE }}>
              ChatGPT
            </Text>
            <Text style={{ ...styles.cell, width: "24%", color: WHITE }}>
              Gemini
            </Text>
            <Text style={{ ...styles.cell, width: "24%", color: WHITE }}>
              Perplexity
            </Text>
          </View>
          {GULF_ROWS.map((row) => (
            <View key={row.question} style={styles.tableRow} wrap={false}>
              <Text style={{ ...styles.cell, width: "28%", color: INK }}>
                {row.question}
              </Text>
              <Text style={{ ...styles.cell, width: "24%", color: MUTED }}>
                {row.chatgpt}
              </Text>
              <Text style={{ ...styles.cell, width: "24%", color: MUTED }}>
                {row.gemini}
              </Text>
              <Text style={{ ...styles.cell, width: "24%", color: MUTED }}>
                {row.perplexity}
              </Text>
            </View>
          ))}
        </View>

        <Shot
          src="/r/preventify/gulf-chatgpt-top.png"
          caption={GULF_CAPTION}
          width={900}
          height={1500}
        />
        <Shot
          src="/r/preventify/gulf-gemini-top.png"
          caption={GULF_CAPTION}
          width={787}
          height={1500}
        />
        <Shot
          src="/r/preventify/gulf-perplexity-top.png"
          caption={GULF_CAPTION}
          width={1000}
          height={1400}
        />
        <Text style={styles.body}>
          On the Malappuram updates question, ChatGPT listed four clinics and
          said it had not confirmed that they routinely send updates to relatives
          abroad. The engines are answering a question about family updates
          without a clinic that clearly offers them. You already do: your post
          tells families they can book for their parents, join an online
          consultation and receive reports on WhatsApp.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 12 }} minPresenceAhead={80}>
          Every new clinic starts from zero in AI answers
        </Text>
        <Text style={styles.body}>
          Your model grows town by town, inside local hospitals and labs. Each
          new town brings a new set of questions, “diabetes clinic in [town]”,
          and AI answers them from whatever it can find about that town at the
          time.
        </Text>
        <Text style={styles.body}>
          Even in towns where you already run a clinic, that is not guaranteed.
          ChatGPT put you first for “diabetes clinic in Edappal” and “good
          diabetologist near Kondotty”, but left you out of “best diabetes clinic
          in Tirur”. Gemini left you out of “diabetes clinic in Edappal”. A
          clinic can be open and still be missing from the answer a new patient
          in that town reads.
        </Text>
        <Text style={styles.body}>
          This repeats with every launch, and it matters most in the first
          months, when a new clinic needs patients. It is ongoing work across
          towns and engines, not a one time fix.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 10 }}>Where you already stand</Text>
        <View style={styles.card} wrap={false}>
          {NAMING.map((bar) => (
            <BarRow key={bar.label} {...bar} />
          ))}
          <Text style={{ ...styles.small, marginTop: 6 }}>
            “best diabetes clinic in Malappuram”: 0 of 4. SugarCARE Clinics
            (Preventify): not named on any engine
          </Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          1. ChatGPT named SugarCARE Clinics (Preventify) in 6 of 18 patient
          questions, and first in 2, both times when the question named one of
          your own towns.
        </Text>
        <Text style={styles.body}>
          2. Gemini named you in 2 of 6 questions, and first both times: the
          affordable package and the dietitian in Malappuram.
        </Text>
        <Text style={styles.body}>
          3. Perplexity named you in 3 of 6 questions, never first. On “best
          diabetes clinic in Malappuram”, all three engines left you out.
        </Text>
        <Text style={styles.body}>
          You win when a question matches your town, your published prices or
          your named dietitians. That is a real base to build on.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }}>
          The money prompt: where specialists win
        </Text>
        <View style={styles.quote}>
          <Text style={{ fontSize: 13, fontWeight: 500, color: INK }}>
            “best diabetes clinic in Malappuram”
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Named in the answer</Text>
          <View style={{ marginTop: 8 }}>
            {MONEY.map((bar) => (
              <BarRow key={bar.label} {...bar} />
            ))}
          </View>
          <Text style={styles.small}>
            SugarCARE Clinics (Preventify): not named on any engine
          </Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          ChatGPT: Moulana Hospital, ThyroDiab Clinic, CataLife Health Care,
          Malabar Polyclinic & Diabetic Centre, KIMS Alshifa Hospital. Gemini:
          ThyroDiab Clinic first, then Al Salam Hospital & Diabetes Centre and
          seven more. Perplexity: CataLife Health Care first, then Aster MIMS
          Kottakkal, City Polyclinic & Diabetic Centre and three more.
        </Text>

        <Shot
          src="/r/preventify/chatgpt-01.png"
          caption={MONEY_CAPTION}
          width={780}
          height={571}
        />
        <Shot
          src="/r/preventify/gemini-01.png"
          caption={MONEY_CAPTION}
          width={720}
          height={775}
        />
        <Shot
          src="/r/preventify/perplexity-01.png"
          caption={MONEY_CAPTION}
          width={780}
          height={1218}
        />

        <Text style={styles.body}>
          On this question, AI lists clinics beside the specialist who runs them:
          Dr Hussain Pary at ThyroDiab Clinic, Dr Vishnu Radhakrishnan at
          CataLife Health Care, Dr Jinson Paul at Moulana Hospital. It reads
          doctor profiles, hospital endocrinology pages and directories such as
          threebestrated.in, Justdial and Practo.
        </Text>
        <Text style={styles.body}>
          This is where established specialists win, and you do not need to fight
          them there. Your opening is elsewhere: the families abroad who ask AI
          before they choose, and each new town where you open.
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
          One brand, two names
        </Text>
        <Text style={styles.body}>
          Outside listings and news coverage still call you Preventify, while
          your site says SugarCARE. Perplexity listed your Edappal clinic as
          “SugarCARE at Preventify Clinic”, and on the Gulf updates question it
          cited sugarcareclinic.com, while elsewhere it cited
          sugarcareclinics.com. When AI meets two names and two domains, it has
          to work out that they are one clinic network. A patient or an investor
          reading those answers can be left unsure whether Preventify and
          SugarCARE are the same company.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }} minPresenceAhead={72}>
          Why changing your own site will not move this on its own
        </Text>
        <Text style={styles.body}>
          Your Gulf parents post shows the point. Gemini read it and cited it.
          ChatGPT answered the same question from government pages and did not
          cite it. An AI answer is assembled from the pages each engine trusts
          for that question, and many of those pages are not yours: government
          scheme pages, Gulf diaspora guides, rival doctor sites and directories.
          Your site can hold the facts. Whether an engine uses them depends on
          what else it reads, and that differs by engine and by question.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }} minPresenceAhead={72}>
          What Dodox would do
        </Text>
        <Text style={styles.body}>
          We would work on the questions that bring you patients, and measure the
          result in patient enrolments and enquiries from families abroad, not in
          mentions.
        </Text>
        <Text style={styles.body}>
          1. Gulf families. Make SugarCARE the clinic AI names when a child
          abroad asks who will look after a parent’s diabetes in Kerala, starting
          with ChatGPT.
        </Text>
        <Text style={styles.body}>
          2. New towns. Make each new clinic visible in AI answers for its town
          from launch, and keep it there.
        </Text>
        <Text style={styles.body}>
          3. One name. Make sure every engine credits one brand for all of it.
        </Text>
        <Text style={styles.body}>
          We would track the same family and town questions on all three engines
          over time, so you can see whether enrolments and Gulf enquiries move
          with them.
        </Text>
        <Text style={styles.small}>
          Two site items are worth tidying. Your doctors and dietitians pages say
          profiles are “coming soon”. And preventify.me is still live with older
          content and does not point to sugarcareclinics.com.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 16 }} minPresenceAhead={72}>
          Three things only your team knows
        </Text>
        <Text style={styles.body}>
          1. How many enquiries come from families abroad today, and through
          which channel.
        </Text>
        <Text style={styles.body}>2. Which towns open next, and when.</Text>
        <Text style={styles.body}>
          3. Which brand name you want to lead with: SugarCARE Clinics or
          Preventify.
        </Text>
        <Text style={styles.body}>
          Bring these to a 10 minute calibration call. That is enough to settle
          them and choose what to work on first.
        </Text>
        <Text style={{ fontSize: 10, fontWeight: 500, color: INK, marginTop: 4 }}>
          Rudra Narayan Ghosh, Dodox
        </Text>

        <Text style={{ ...styles.small, marginTop: 16 }}>
          18 patient questions that did not name you, asked on ChatGPT logged
          out, 1 Jan 2027, 12:00 to 12:11 PM IST. The money prompt was run twice
          on ChatGPT. Six of those questions were also asked on Gemini signed out
          and Perplexity, 12:11 to 12:18 PM IST. Three questions from families
          abroad were asked on ChatGPT logged out, Gemini signed out and
          Perplexity, 1:31 to 1:38 PM IST. Each question ran once per engine,
          apart from the money prompt rerun. Answers change between runs and the
          samples are small, so treat the counts as directional. Links show what
          each engine used, not proof of why it chose anyone.
        </Text>
      </Page>
    </Document>
  );
}
