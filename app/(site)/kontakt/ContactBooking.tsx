"use client";

import { useState } from "react";
import { BookingSection } from "../../components/BookingSection";
import { CONTACT } from "../../lib/site";
import { BOOKING_OPTIONS } from "../../lib/services";

export function ContactBooking({ initialService }: { initialService: string }) {
  const [service, setService] = useState(initialService);

  return (
    <BookingSection
      kicker="APPLY"
      title="ZASEBNI POSVET"
      subtitle="Omejena kapaciteta. Povej kaj voziš in kakšen standard pričakuješ."
      vehiclePlaceholder="Model vozila (npr. Porsche 911 Carrera)"
      emailPlaceholder="Email"
      service={service}
      onServiceChange={setService}
      opt0="Izberi storitev"
      opt1={BOOKING_OPTIONS[0]}
      opt2={BOOKING_OPTIONS[1]}
      opt3={BOOKING_OPTIONS[2]}
      opt4={BOOKING_OPTIONS[3]}
      opt5={BOOKING_OPTIONS[4]}
      opt6={BOOKING_OPTIONS[5]}
      submitLabel="Pošlji zahtevek"
      responseNote="Odgovorimo v 24–48h. Samo po dogovoru."
      quickContact="HITER KONTAKT"
      qcSub="Če želiš hiter odgovor, nas kontaktiraj direktno."
      qc1="Email"
      qc2="Instagram"
      qc3="Telefon"
      contact={{
        email: CONTACT.email,
        instagram: CONTACT.instagram,
        phone: `tel:${CONTACT.phoneE164}`,
      }}
    />
  );
}
