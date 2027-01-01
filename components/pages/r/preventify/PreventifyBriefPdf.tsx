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
    fontSize: 22,
    fontWeight: 500,
    letterSpacing: -0.4,
    lineHeight: 1.2,
    color: INK,
  },
  h2: {
    fontSize: 14,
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
    padding: 12,
    marginTop: 10,
  },
  quote: {
    borderLeftWidth: 2,
    borderLeftColor: ACCENT,
    paddingLeft: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  shot: {
    width: "100%",
    maxHeight: 620,
    objectFit: "contain",
    marginTop: 8,
    backgroundColor: WHITE,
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
    padding: 6,
    fontSize: 8,
    lineHeight: 1.4,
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

const STRENGTH_ROWS = [
  {
    strength: "Nine clinics in small towns",
    verified:
      "Clinic pages for towns across Malappuram, Kozhikode, Palakkad and Thrissur, run inside local hospitals and labs",
    ai: "Only for your own towns. ChatGPT first for Edappal and Kondotty, fourth near Pattambi. Not named for Tirur, Kozhikode or Calicut.",
  },
  {
    strength: "Published prices",
    verified: "Metabolic Health Check ₹1,799, programmes from ₹300 a month",
    ai: "Yes. ChatGPT second for the affordable package, citing the ₹1,799 check. Gemini first, citing plans from ₹300 a month. Perplexity second, calling you the lowest priced private programme it found.",
  },
  {
    strength: "Named dietitians",
    verified: "Dietitians named on the Tirur and Edappal clinic pages",
    ai: 'Yes. Gemini first for "dietitian for diabetes in Malappuram", ChatGPT third. Perplexity did not name you.',
  },
  {
    strength: "Diabetes and BP cared for together",
    verified:
      "Your positioning across diabetes, BP, weight and related conditions",
    ai: 'Once. ChatGPT added you after its list of five for "clinic that treats diabetes and BP together in Kerala".',
  },
  {
    strength: "Families in the Gulf",
    verified:
      "Your blog speaks to children in the Gulf arranging care for parents in Kerala",
    ai: "No clinic at all. ChatGPT named no clinic or doctor for this question.",
  },
  {
    strength: "60,000+ patients in Kerala",
    verified: "Your own figure",
    ai: "Never mentioned.",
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
          AI names SugarCARE when it can quote a fact. For “best diabetes clinic
          in Malappuram”, it names doctors.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 18 }}>
          AI knows your towns and your prices. It does not know your doctors.
        </Text>
        <Text style={styles.body}>
          When a patient asks for a diabetes clinic in Edappal or a diabetologist
          near Kondotty, ChatGPT puts SugarCARE Clinics (Preventify) first. When
          the question asks for a price or a dietitian, AI quotes your own pages:
          the ₹1,799 Metabolic Health Check, plans from ₹300 a month, and the
          dietitians named on your Tirur and Edappal pages. Gemini put you first
          on both of those questions.
        </Text>
        <Text style={styles.body}>
          Ask “best diabetes clinic in Malappuram” and you are gone. None of
          ChatGPT, Gemini or Perplexity named you. Each one built its shortlist
          around a named specialist: Dr Hussain Pary at ThyroDiab Clinic, Dr
          Vishnu Radhakrishnan at CataLife Health Care, Dr Jinson Paul at Moulana
          Hospital. Your doctors page says “Our doctors’ profiles are coming
          soon.”
        </Text>

        <View style={styles.card} wrap={false}>
          {NAMING.map((bar) => (
            <BarRow key={bar.label} {...bar} />
          ))}
          <Text style={{ ...styles.small, marginTop: 6 }}>
            ChatGPT named SugarCARE Clinics (Preventify) in 6 of 18 patient
            questions, and first in 2, both times when the question named one of
            your own towns.
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            Gemini named you in 2 of 6 questions, and first both times: the
            affordable package and the dietitian in Malappuram.
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            Perplexity named you in 3 of 6 questions, never first. On “best
            diabetes clinic in Malappuram”, all three engines left you out.
          </Text>
        </View>

        <Text style={{ ...styles.label, marginTop: 14 }}>Walkthrough</Text>
        <Text style={styles.body}>
          Watch the 90 to 120 second walkthrough. Opens in a new tab from the
          online brief.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 10 }} minPresenceAhead={80}>
          How AI picks: a named doctor, and a role for each clinic
        </Text>
        <Text style={styles.body}>
          When the question is about a district or a city, AI answers with
          people. It lists clinics next to the specialist who runs them, and it
          reads hospital endocrinology pages and doctor directories such as
          threebestrated.in, Justdial and Practo to find those names.
        </Text>

        <View style={styles.card} wrap={false}>
          <Text style={{ fontSize: 10, fontWeight: 500, color: INK }}>
            ThyroDiab Clinic, Dr Hussain Pary.
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            First on Gemini and first in ChatGPT’s list for “best diabetes clinic
            in Malappuram”. Gemini cited his own site, drhussainpary.com,
            alongside the clinic site.
          </Text>
        </View>
        <View style={styles.card} wrap={false}>
          <Text style={{ fontSize: 10, fontWeight: 500, color: INK }}>
            CataLife Health Care, Dr Vishnu Radhakrishnan.
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            First on Perplexity for the same question, and first when we reran it
            on ChatGPT. ChatGPT linked his profile on threebestrated.in.
          </Text>
        </View>
        <View style={styles.card} wrap={false}>
          <Text style={{ fontSize: 10, fontWeight: 500, color: INK }}>
            Dr Mohan’s Diabetes Specialities Centre.
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            First on Gemini and Perplexity for “best diabetes hospital in
            Kozhikode”, and first on ChatGPT for “best diabetologist in Calicut”,
            with Dr Nisanth T V named.
          </Text>
        </View>
        <View
          wrap={false}
          style={{
            ...styles.card,
            borderColor: "#f0c2be",
            backgroundColor: "#fdf6f5",
          }}
        >
          <Text style={{ fontSize: 10, fontWeight: 500, color: CRITICAL }}>
            SugarCARE Clinics (Preventify), when named
          </Text>
          <Text style={{ ...styles.small, marginTop: 4 }}>
            The town clinic: first on ChatGPT for Edappal and Kondotty. The
            affordable option: Gemini first for the affordable package, and
            Perplexity listed you eighth on the Kerala question, outside its main
            table, under “Tight budget”. The dietitian clinic: Gemini first,
            ChatGPT third, naming Dt. Shehala, Dt. Neethu and Dt. Anjana.
          </Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          Your rivals are cast as the specialist to see. You are cast as the
          nearby, affordable or diet led option. That is a real role, and it is
          why you win the questions that ask for it. It is not the role a patient
          uses when they ask which clinic is best.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }}>The money prompt</Text>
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
            Across ChatGPT’s first run, ChatGPT’s rerun, Gemini and Perplexity.
            SugarCARE Clinics (Preventify) was not named in any run.
          </Text>
        </View>
        <Text style={{ ...styles.body, marginTop: 10 }}>
          Five of your nine clinics are in Malappuram district: Kondotty,
          Areekode, Chemmad, Tirur and Edappal. This is the question your home
          district asks.
        </Text>

        <Shot
          src="/r/preventify/chatgpt-01.png"
          caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
          width={780}
          height={571}
        />
        <Shot
          src="/r/preventify/gemini-01.png"
          caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
          width={720}
          height={775}
        />
        <Shot
          src="/r/preventify/perplexity-01.png"
          caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
          width={780}
          height={1218}
        />

        <Text style={styles.body}>
          ChatGPT opened by recommending Moulana Hospital, Perinthalmanna, then
          ThyroDiab Clinic, and named a doctor beside four of its five picks.
          Gemini put ThyroDiab Clinic first, naming Dr Hussain Pary, and
          described it as focusing “on diabetes (Type 1, Type 2, and
          gestational), thyroid disorders, metabolic health, CGM, and insulin
          pump therapy”. It also notes the clinic’s locations include Tirur,
          where you have a clinic. Perplexity put CataLife first and named Dr
          Vishnu Radhakrishnan.
        </Text>
        <Text style={styles.body}>
          The pages behind these answers are doctor profiles, hospital
          endocrinology departments and doctor directories. None of them is a
          review of your clinics.
        </Text>
        <Text style={styles.body}>
          Our reading: at district level, AI is not choosing between clinics. It
          is choosing between specialists it can name. Your clinic pages give it
          a place, hours and a price. They do not yet give it a doctor.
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

        <Text style={{ ...styles.h2, marginTop: 16 }} minPresenceAhead={80}>
          What you have, and what AI repeats about you
        </Text>
        {STRENGTH_ROWS.map((row) => (
          <View key={row.strength} style={styles.card} wrap={false}>
            <Text style={{ fontSize: 10, fontWeight: 500, color: INK }}>
              {row.strength}
            </Text>
            <Text style={{ ...styles.label, marginTop: 8 }}>
              What we could verify
            </Text>
            <Text style={{ ...styles.small, marginTop: 3 }}>{row.verified}</Text>
            <Text style={{ ...styles.label, marginTop: 8 }}>
              Does AI repeat it?
            </Text>
            <Text
              style={{
                ...styles.small,
                marginTop: 3,
                color: CRITICAL,
                fontWeight: 500,
              }}
            >
              {row.ai}
            </Text>
          </View>
        ))}
        <Text style={{ ...styles.body, marginTop: 10 }}>
          Your published prices and named dietitians are the asset to build on.
          Few local clinics publish their prices, and AI repeats yours when a
          patient asks about cost. Your doctors are the missing piece: the
          district shortlists are built from named specialists, and your doctors
          page does not name yours yet.
        </Text>
        <Shot
          src="/r/preventify/gemini-10.png"
          caption="Gemini signed out, 1 Jan 2027. SugarCARE Clinic (Tirur) is first for the affordable package."
          width={720}
          height={863}
        />

        <View wrap={false}>
          <Text style={styles.label}>Our reading</Text>
          <Text style={styles.h2}>Where you can win first</Text>
        </View>
        <Text style={styles.body}>
          1. Closest: price, dietitian and combined diabetes and BP questions. AI
          already names you on these, and your own pages are what it quotes.
        </Text>
        <Text style={styles.body}>
          2. Next: your own towns. You are first for Edappal and Kondotty on
          ChatGPT, but not for Tirur, and Gemini did not name you for Edappal.
        </Text>
        <Text style={styles.body}>
          3. Open ground: families in the Gulf managing a parent’s diabetes.
          ChatGPT named no clinic, so any clinic that publishes how it helps
          those families can become the answer.
        </Text>
        <Text style={styles.body}>
          4. Later: district and city “best clinic” questions, where the
          shortlist is built from named specialists.
        </Text>
        <Text style={styles.body}>
          Changing your own site will not move these shortlists on its own. On
          the money prompt, the engines read rival doctor sites, hospital
          department pages and directories such as Justdial, Practo and
          threebestrated.in. A patient who asks AI for the best clinic is shown
          the specialists those pages name. Your site can give AI the facts, but
          the district answer is assembled from pages you do not control, and
          from doctors those pages can name.
        </Text>

        <Text style={{ ...styles.h2, marginTop: 8 }} minPresenceAhead={72}>
          What we would do
        </Text>
        <Text style={styles.body}>
          1. Give AI a named specialist to attach to SugarCARE. The doctors who
          lead your care, published where a patient or an engine can check them.
        </Text>
        <Text style={styles.body}>
          2. Work the sources each engine uses for the district questions: the
          doctor directories and listings on Justdial, Practo and
          threebestrated.in, with one consistent name.
        </Text>
        <Text style={styles.body}>
          3. Settle the name. Outside listings and news coverage still say
          Preventify, your site says SugarCARE, and Perplexity listed you for
          Edappal as “SugarCARE at Preventify Clinic”. One name, repeated
          everywhere, gives AI one clinic to credit.
        </Text>
        <Text style={styles.body}>
          4. Claim the open ground. Publish how SugarCARE supports families in
          the Gulf, where no clinic was named.
        </Text>
        <Text style={styles.body}>
          5. Retest the same questions. Compare who gets named, and in what role.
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
          1. Which doctors lead care at each clinic, and which of them can be
          named publicly.
        </Text>
        <Text style={styles.body}>
          2. Which name you want patients and AI to use: SugarCARE Clinics,
          Preventify, or both together.
        </Text>
        <Text style={styles.body}>
          3. Which towns and patient groups matter most to you this year,
          including families arranging care from the Gulf.
        </Text>
        <Text style={styles.body}>
          Bring these to a 10 minute calibration call. That is enough to settle
          them and choose what to test first.
        </Text>
        <Text style={{ fontSize: 10, fontWeight: 500, color: INK, marginTop: 4 }}>
          Rudra Narayan Ghosh, Dodox
        </Text>

        <Text style={{ ...styles.small, marginTop: 16 }}>
          18 patient questions that did not name you, asked on ChatGPT logged
          out, 1 Jan 2027, 12:00 to 12:11 PM IST. The money prompt was run twice
          on ChatGPT. Six of the questions were also asked on Gemini signed out
          and Perplexity, 12:11 to 12:18 PM IST. Each question ran once per
          engine, apart from that rerun. Answers change between runs and the
          samples are small, so treat the counts as directional. Links show what
          each engine used, not proof of why it chose anyone.
        </Text>
      </Page>
    </Document>
  );
}
