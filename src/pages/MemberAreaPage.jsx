import { useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import Checkbox from "../components/Checkbox";
import FormInput from "../components/FormInput";
import SuccessState from "../components/SuccessState";
import { memberAccount } from "../data/memberAccount";
import { breadcrumbFor, findPage } from "../data/routes";

export default function MemberAreaPage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const [saved, setSaved] = useState(false);
  const [preferences, setPreferences] = useState(memberAccount.subscriptions);
  const [notifications, setNotifications] = useState(memberAccount.notifications);

  const content = () => {
    if (pathname === "/member/profile") return <div className="account-card"><h2>Profile details</h2><FormInput label="Name" id="profile-name" defaultValue={memberAccount.profile.name} /><FormInput label="Organization" id="profile-org" defaultValue={memberAccount.profile.organization} /><FormInput label="Role" id="profile-role" defaultValue={memberAccount.profile.role} /><Button onClick={() => setSaved(true)}>Save profile</Button></div>;
    if (pathname === "/member/notifications") return <div className="account-card"><h2>Recent notifications</h2><div className="notification-list">{notifications.map((item) => <article key={item.id} className={item.read ? "" : "is-new"}><span /><p>{item.text}</p><button type="button" onClick={() => setNotifications((current) => current.map((note) => note.id === item.id ? { ...note, read: !note.read } : note))}>Mark {item.read ? "unread" : "read"}</button></article>)}</div></div>;
    if (pathname === "/member/groups") return <div className="account-card"><h2>Your groups</h2><div className="group-list">{memberAccount.groups.map((group) => <article key={group}><span>{group.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span><div><h3>{group}</h3><p>Access discussions, files, and upcoming sessions.</p></div><Button to="/committees" variant="secondary">Open group</Button></article>)}</div></div>;
    if (pathname === "/member/subscriptions") return <div className="account-card"><h2>Communication preferences</h2>{memberAccount.subscriptions.map((item) => <Checkbox key={item} id={item.replaceAll(" ", "-")} label={item} checked={preferences.includes(item)} onChange={() => setPreferences((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} />)}<Button onClick={() => setSaved(true)}>Save preferences</Button></div>;
    if (pathname === "/member/account-settings") return <div className="account-card"><h2>Account settings</h2><FormInput label="Email address" id="account-email" type="email" defaultValue="jordan.lee@example.org" /><FormInput label="Language" id="account-language" as="select" defaultValue="English"><option>English</option><option>French</option><option>Spanish</option></FormInput><Checkbox id="account-mfa" label="Use additional sign-in verification" /><Button onClick={() => setSaved(true)}>Save settings</Button></div>;
    return <div className="account-card"><h2>Orders and registrations</h2><div className="order-table">{memberAccount.orders.map((order) => <article key={order.id}><span>{order.id}</span><strong>{order.type}</strong><span>{order.total}</span><span className="tag tag--soft">{order.status}</span></article>)}</div></div>;
  };

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section"><div className="container account-layout">
        <aside><span className="person-card__avatar">JL</span><h3>{memberAccount.profile.name}</h3><p>{memberAccount.profile.organization}</p><Button to="/member/profile" variant="secondary">View profile</Button></aside>
        <div>{saved && <SuccessState title="Changes saved" message="Your mock account has been updated." />}{content()}</div>
      </div></section>
    </>
  );
}
