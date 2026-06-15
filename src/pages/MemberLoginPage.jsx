import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import FormInput from "../components/FormInput";
import Checkbox from "../components/Checkbox";
import Button from "../components/Button";
import ErrorMessage from "../components/ErrorMessage";
import { breadcrumbFor, findPage } from "../data/routes";

export default function MemberLoginPage() {
  const page = findPage("/member/login");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) setError(true);
    else navigate("/member/profile");
  };
  return <><PageHero {...page} breadcrumbs={breadcrumbFor(page.path)} /><section className="section section--tint"><div className="container login-shell"><form className="registration-card registration-form" onSubmit={submit}>{error && <ErrorMessage>Enter a valid email and a password with at least six characters.</ErrorMessage>}<FormInput label="Email address" id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /><FormInput label="Password" id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} /><Checkbox id="remember" label="Keep me signed in on this device" /><Button type="submit">Sign in</Button><Button to="/join" variant="secondary">Become a member</Button></form></div></section></>;
}
