import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import FormInput from "../components/FormInput";
import SuccessState from "../components/SuccessState";
import { breadcrumbFor, findPage } from "../data/routes";

export default function DonationFlowPage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [amount, setAmount] = useState(searchParams.get("amount") ?? "50");
  const [frequency, setFrequency] = useState(searchParams.get("frequency") ?? "One time");

  if (pathname === "/donate/thank-you") return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><section className="section"><div className="container state-page"><SuccessState title="Thank you for investing in collaboration" message="This prototype donation is complete. A real implementation would now provide a receipt and payment reference." /><Button to="/digital-resources/projects">See Alliance projects</Button></div></section></>;

  if (pathname === "/donate/cart") return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container checkout-layout">
        <div className="cart-summary"><span className="eyebrow">Donation summary</span><h2>{frequency} contribution</h2><div><span>Supporting ID Alliance programs</span><strong>${amount}</strong></div><button type="button" onClick={() => navigate("/donate")}>Edit donation</button></div>
        <form className="registration-card registration-form" onSubmit={(event) => { event.preventDefault(); navigate("/donate/thank-you"); }}><h2>Donor details</h2><FormInput label="Full name" id="donor-name" required /><FormInput label="Email address" id="donor-email" type="email" required /><FormInput label="Country" id="donor-country" required /><Button type="submit">Complete prototype donation</Button><small>No payment information is collected in this prototype.</small></form>
      </div></section>
    </>
  );

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section section--tint"><div className="container donate-layout">
        <div><span className="eyebrow">Your impact</span><h2>Fund practical, independent collaboration</h2><p>Contributions support member convening, community participation, policy translation, and open digital resources.</p><div className="impact-list"><p><span>01</span>Bring diverse experts and communities together.</p><p><span>02</span>Translate evidence into accessible policy resources.</p><p><span>03</span>Support equitable participation in global health forums.</p></div></div>
        <div className="registration-card donation-picker">
          <div className="tabs__list">{["One time", "Monthly"].map((item) => <button type="button" aria-selected={frequency === item} key={item} onClick={() => setFrequency(item)}>{item}</button>)}</div>
          <div className="amount-grid">{["25", "50", "100", "250"].map((value) => <button type="button" className={amount === value ? "is-selected" : ""} key={value} onClick={() => setAmount(value)}>${value}</button>)}</div>
          <FormInput label="Custom amount" id="custom-amount" type="number" min="5" value={amount} onChange={(event) => setAmount(event.target.value)} />
          <Button onClick={() => navigate(`/donate/cart?amount=${amount}&frequency=${frequency}`)} disabled={!amount || Number(amount) < 5}>Continue to donation cart</Button>
        </div>
      </div></section>
    </>
  );
}
