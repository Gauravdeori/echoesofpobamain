import LegalLayout, { LegalSection, LegalList } from "@/components/LegalLayout";

const CONTACT_EMAIL = "echoesofpoba@gmail.com";
const LAST_UPDATED = "8 August 2026";

const PrivacyPolicy = () => (
  <LegalLayout
    eyebrow="Privacy"
    title="Privacy Policy"
    intro="Echoes of Poba is a community-driven environmental initiative. This policy explains what information we collect when you use this website or take part in our work, how we use it, and the choices you have."
    lastUpdated={LAST_UPDATED}
  >
    <LegalSection title="1. Who we are">
      <p>
        Echoes of Poba (“we”, “us”, “our”) is a volunteer-led environmental initiative working to
        clean and protect Poba Reserve Forest in Dhemaji district, Assam, India, along the
        Assam–Arunachal Pradesh border. You can reach us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </LegalSection>

    <LegalSection title="2. Information you give us">
      <p>We only ask for information when you choose to share it with us:</p>
      <LegalList
        items={[
          <>
            <strong className="text-foreground/85">Volunteer sign-up.</strong> When you fill in our
            volunteer form we collect your name, email address, phone number, and any message you
            write.
          </>,
          <>
            <strong className="text-foreground/85">Newsletter.</strong> When you subscribe we collect
            your email address.
          </>,
          <>
            <strong className="text-foreground/85">Direct contact.</strong> If you email us or write
            to us on social media, we keep that correspondence so we can reply.
          </>,
        ]}
      />
      <p>
        We do not ask for financial account details, government identification, or any other
        sensitive personal information through this website.
      </p>
    </LegalSection>

    <LegalSection title="3. Information collected automatically">
      <p>
        Our website does not run advertising or cross-site tracking cookies. Our hosting provider
        records standard technical information such as your IP address, browser type, and the pages
        requested, which is used to keep the site running and secure.
      </p>
      <p>
        When you submit a form, a copy is also saved in your own browser’s local storage on your
        device. This never leaves your device, and clearing your browser data removes it.
      </p>
    </LegalSection>

    <LegalSection title="4. How we use your information">
      <LegalList
        items={[
          "To respond to your enquiry and to contact you about volunteering.",
          "To organise clean-up drives, plantation drives, treks, and other events.",
          "To send newsletters, event invitations, and updates, if you have subscribed.",
          "To maintain and improve this website.",
        ]}
      />
      <p>
        We do not sell, rent, or trade your personal information, and we do not use it for automated
        decision-making or profiling.
      </p>
    </LegalSection>

    <LegalSection title="5. Service providers we rely on">
      <p>
        We use a small number of third-party services to run this site. Each processes only what is
        necessary for its function, under its own privacy policy:
      </p>
      <LegalList
        items={[
          <>
            <strong className="text-foreground/85">FormSubmit</strong> — delivers volunteer and
            newsletter form submissions to our email inbox.
          </>,
          <>
            <strong className="text-foreground/85">Google (Gmail, Firebase)</strong> — email,
            website content storage, and sign-in for our own administrators.
          </>,
          <>
            <strong className="text-foreground/85">Our website host</strong> — serves the pages of
            this site and keeps standard access logs.
          </>,
        ]}
      />
      <p>
        We may also disclose information where we are legally required to do so, or where it is
        necessary to protect the safety of our volunteers or the public.
      </p>
    </LegalSection>

    <LegalSection title="6. Photographs and video">
      <p>
        We photograph and film our events and publish selected images on this website and on our
        social media to document our work. If you appear in a photograph and would like it removed,
        email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>{" "}
        and we will take it down. If a child appears in a photograph, a parent or guardian may make
        that request on their behalf.
      </p>
    </LegalSection>

    <LegalSection title="7. Volunteers under 18">
      <p>
        Many of our activities involve students and young people, and we welcome them. If you are
        under 18, please sign up with the knowledge and consent of a parent or guardian, and have
        them accompany you or approve your participation in field activities. If you believe a child
        has given us personal information without that consent, contact us and we will delete it.
      </p>
    </LegalSection>

    <LegalSection title="8. How long we keep information">
      <p>
        We keep volunteer and enquiry details for as long as needed to stay in touch about our work,
        and newsletter subscriptions until you unsubscribe. You can ask us to delete your
        information at any time.
      </p>
    </LegalSection>

    <LegalSection title="9. Your choices and rights">
      <LegalList
        items={[
          "Ask what personal information we hold about you.",
          "Ask us to correct anything that is inaccurate.",
          "Ask us to delete your information.",
          "Unsubscribe from our newsletter at any time by replying to any email or writing to us.",
        ]}
      />
      <p>
        To make any of these requests, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>
        . We will respond as promptly as we reasonably can.
      </p>
    </LegalSection>

    <LegalSection title="10. Security">
      <p>
        We take reasonable steps to protect the information you share with us. However, no website or
        method of transmission over the internet is completely secure, and we cannot guarantee
        absolute security.
      </p>
    </LegalSection>

    <LegalSection title="11. Changes to this policy">
      <p>
        We may update this policy from time to time. The date at the top of this page shows when it
        was last revised, and any changes take effect once posted here.
      </p>
    </LegalSection>

    <LegalSection title="12. Contact us">
      <p>
        Questions about this policy or about how we handle your information? Write to us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-forest-deep font-medium hover:underline">
          {CONTACT_EMAIL}
        </a>
        , or reach us through the contact details in the footer of this site.
      </p>
    </LegalSection>
  </LegalLayout>
);

export default PrivacyPolicy;
