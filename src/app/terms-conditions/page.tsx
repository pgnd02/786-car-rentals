"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const termsData = [
  {
    id: 1,
    title: "1. Introduction",
    content: `1.1 This agreement for the hire of a vehicle from 168Rentals Pty Ltd ABN 32 694 287 851 ("we", "us", "our") is made up of:
(a) the rental agreement you sign for the vehicle; and
(b) these Rental Terms and Conditions.

1.2 This Rental Contract is governed by the laws of Victoria, Australia. You agree that Victorian courts have non-exclusive jurisdiction over any dispute arising from this contract.

1.3 The Australian Consumer Law applies to this Rental Contract. Nothing in these Terms excludes, restricts, or modifies any rights you may have under the Australian Consumer Law or equivalent Commonwealth, State, or Territory legislation.

1.4 We may use electronic signatures. By signing electronically, you consent to this method and acknowledge acceptance of these Terms and your obligations under the Rental Contract.`,
  },
  {
    id: 2,
    title: "2. Who Is Permitted to Drive the Vehicle",
    content: `2.1 Only you or an approved Authorised Driver may drive the vehicle. Allowing any unapproved person to drive is a Major Breach and removes all entitlement to Damage Cover under clause 7.

2.2 Age requirements:
• Luxury vehicles: Drivers must be aged 25 to 75 years and have held a valid licence for at least 12 months.
• Daily vehicles: Any person holding a valid government-authorised driver licence may rent and drive the vehicle, subject to all other licence requirements in this clause.

2.3 All drivers must hold a current and valid licence that:
(a) is issued in Australia or internationally (with a valid International Driving Permit or approved English translation if not in English);
(b) is appropriate for the vehicle class; and
(c) is not subject to restrictions or conditions.

2.4 Learner, provisional, and probationary licence holders are not permitted to drive any vehicle.

2.5 The vehicle must not be driven if your licence, or that of an Authorised Driver, has been cancelled within two years before the rental start date.`,
  },
  {
    id: 3,
    title: "3. Prohibited Use",
    content: `3.1 The vehicle must not be driven:
(a) while under the influence of alcohol or drugs or exceeding legal limits;
(b) recklessly or dangerously;
(c) if unsafe or damaged;
(d) without a current valid licence;
(e) by anyone other than the renter or an Authorised Driver.

3.2 The vehicle must not be used:
(a) for illegal purposes;
(b) to transport hazardous or dangerous goods beyond domestic use;
(c) to tow or propel another vehicle or trailer;
(d) to transport illegal substances;
(e) for motor trade testing or demonstrations;
(f) in an unsafe or unroadworthy condition.

3.3 You must not:
(a) deliberately or recklessly damage the vehicle;
(b) modify the vehicle;
(c) sell, lease, or dispose of the vehicle;
(d) register any interest in the vehicle under the Personal Property Securities Act 2009.

3.4 The vehicle must not be used to carry:
(a) passengers for hire or rideshare without written approval noted on the Rental Agreement;
(b) more passengers than legally permitted;
(c) loads exceeding legal or manufacturer limits.

3.5 Pets or animals are prohibited (except assistance animals). Smoking is not permitted. Additional cleaning fees apply if breached.

3.6 Mobile phones or GPS devices must not be held or touched while driving unless mounted and used hands-free.`,
  },
  {
    id: 4,
    title: "4. Prohibited Areas",
    content: `4.1 The vehicle must not be used:
(a) off-road;
(b) on flooded or flood-prone roads;
(c) on beaches, waterways, or floodwaters;
(d) on closed or officially warned roads;
(e) where unsafe to drive.

4.2 The vehicle must not be taken:
(a) into rural areas or outer Melbourne fringe;
(b) interstate without prior written approval recorded on the Rental Agreement.`,
  },
  {
    id: 5,
    title: "5. Your Obligations",
    content: `5.1 A 50% booking deposit is payable and is non-refundable if cancelled.

5.2 Before vehicle collection, you must pay remaining rental charges and the Security Bond.

5.3 The Security Bond is refundable provided all fees are paid, the vehicle is returned on time, undamaged, clean, fully fuelled, and no Major Breach occurred.

5.4 You must inspect the vehicle at pickup. Photos will be taken at start and end of the rental.

5.5 You are responsible for all tolls, fines, infringements, and enforcement costs.

5.6 Seatbelt and child restraint laws must be followed at all times.

5.7 The vehicle must be locked when unattended, and keys must remain in your possession.

5.8 You must take reasonable care of the vehicle, including fluids, tyres, correct fuel, and load limits.

5.9 Any warning lights or faults must be reported immediately.

5.10 Repairs, towing, or salvage must not occur without our written approval.

5.11 Approved expenses will only be reimbursed with original receipts and no Major Breach.

5.12 The vehicle must not be left unattended.`,
  },
  {
    id: 6,
    title: "6. Toll Charges",
    content: `6.1 Vehicles are not fitted with e-tags. You must arrange toll payments.

6.2 Failure to do so will incur a $50 administration fee.`,
  },
  {
    id: 7,
    title: "7. Damage Cover",
    content: `7.1 Standard Damage Cover is included, subject to these Terms. You remain liable up to the Damage Excess unless we determine you were not at fault and the other party's insurer accepts liability.

7.2 Damage Excess may be charged after repairs, theft determination, or third-party assessment.

7.3 A claims administration fee applies to all accident or theft claims.`,
  },
  {
    id: 8,
    title: "8. Damage Cover Exclusions",
    content: `8.1 No cover applies for damage arising from a Major Breach, unauthorised drivers, overhead damage, underbody damage, or water immersion.

8.2 No cover applies to accessories, personal belongings, or property left in the vehicle.`,
  },
  {
    id: 9,
    title: "9. Rental Period & Charges",
    content: `9.1 The Rental Agreement specifies rental duration and charges.

9.2 Failure to return the vehicle may result in termination and recovery or police reporting.

9.3 Early returns do not qualify for refunds.

9.4 One-way returns incur fees up to $500 if not pre-approved.

9.5 Vehicles must be returned during business hours unless agreed.

9.6 Late returns incur additional charges. After-hours returns require SMS confirmation.

9.7 Refuelling fees apply if returned without a full tank.

9.8 Daily kilometre limits apply. Excess kilometres incur $20 per km.

9.9 Late arrivals incur a $200 fee.

9.10 You authorise credit card charges for unpaid amounts.

9.11 Defaults may be reported to credit agencies.`,
  },
  {
    id: 10,
    title: "10. Cancellation",
    content: `10.1 Booking deposits are forfeited upon cancellation.

10.2 Late cancellations or no-shows may incur full rental charges.

10.3 Cancellations are effective only when confirmed by us.`,
  },
  {
    id: 11,
    title: "11. Accidents & Breakdowns",
    content: `11.1 Roadside assistance is provided for breakdowns only.

11.2 Additional charges apply for incorrect fuel, flat batteries, lost keys, or lockouts.

11.3 We are not liable for consequential losses.`,
  },
  {
    id: 12,
    title: "12. Accident Reporting",
    content: `12.1 Accidents or theft must be reported within 24 hours.

12.2 Police reporting is required where injury, hit-and-run, or impairment is involved.

12.3 You must collect details, photos, witnesses, and cooperate fully.`,
  },
  {
    id: 13,
    title: "13. Major Breach Consequences",
    content: `13.1 A Major Breach removes all Damage Cover and makes you fully liable. Vehicles may be remotely disabled and no refund applies.

13.2 We may immediately terminate the Rental Contract.`,
  },
  {
    id: 14,
    title: "14. Privacy",
    content: `We comply with Australian Privacy Principles and may use GPS tracking during rentals.`,
  },
  {
    id: 15,
    title: "15. PPSA",
    content: `You acknowledge our security interest under the Personal Property Securities Act 2009.`,
  },
  {
    id: 16,
    title: "16. Definitions",
    content: `All definitions remain unchanged in substance, with "We / Us / Our" meaning 168Rentals Pty Ltd ABN 32 694 287 851.`,
  },
];

export default function TermsConditionsPage() {
  const [openSection, setOpenSection] = useState<number | null>(1);

  const toggleSection = (id: number) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-[#0e0e0f]">
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-zinc-400 text-sm uppercase tracking-widest mb-4">RENTAL</p>
          <h1 className="font-gloock text-4xl md:text-5xl lg:text-6xl text-white">
            Terms & Conditions
          </h1>
        </div>
      </section>

      {/* Terms Accordion */}
      <section className="py-8 px-6 pb-20">
        <div className="max-w-4xl mx-auto space-y-3">
          {termsData.map((section) => (
            <div key={section.id} className="overflow-hidden">
              {/* Accordion Header */}
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                className={`w-full flex items-center justify-between px-6 py-4 text-left transition-all duration-300 ${
                  openSection === section.id
                    ? "bg-zinc-600 text-white"
                    : "bg-zinc-700 text-white hover:bg-zinc-600"
                }`}
              >
                <span className="font-medium text-sm md:text-base">{section.title}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openSection === section.id ? "rotate-90" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={openSection === section.id ? "M5 15l7-7 7 7" : "M9 5l7 7-7 7"}
                  />
                </svg>
              </button>

              {/* Accordion Content */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openSection === section.id ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-6 bg-[#0e0e0f] border-x border-b border-white/10">
                  <div className="text-white/80 text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
