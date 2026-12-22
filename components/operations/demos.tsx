"use client"

import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react"
import { useId, useRef, useState } from "react"
import Link from "next/link"
import { training } from "@/content/data/operations"

const modules = ["Fire safety & assembly point", "Allergen procedure", "Using the till", "Check-in walkthrough", "Quick check: guest complaints"]

function Induction() {
  const [done, setDone] = useState([true, true, true, false, false])
  const [walkthrough, showWalkthrough] = useState(false)
  const completed = done.filter(Boolean).length
  const toggle = (index: number) => setDone(done.map((value, i) => i === index ? !value : value))

  return (
    <div className="ops-phone">
      <header>
        <p className="ops-kicker">Front of house induction</p>
        <h4>Welcome, Sam</h4>
        <progress aria-label="Induction progress" value={completed} max={5} />
        <p aria-live="polite">{completed} of 5 modules complete{completed === 5 && " · Induction complete"}</p>
      </header>
      <div className="ops-phone-body">
        {modules.map((label, index) => index === 3 ? (
          <div className="ops-walkthrough" key={label}>
            <strong>{label}</strong>
            <div className="ops-demo-still">
              {walkthrough ? "Check the booking and confirm the guest’s details. Explain breakfast times, then show them how to find their room." : "Sample walkthrough"}
            </div>
            <button type="button" className="ops-button" aria-expanded={walkthrough} onClick={() => showWalkthrough(!walkthrough)}>{walkthrough ? "Close walkthrough" : "Open walkthrough"}</button>
            {walkthrough && <button className="ops-module" type="button" aria-pressed={done[index]} onClick={() => toggle(index)}>{done[index] ? "✓ Completed" : "Mark complete"}</button>}
          </div>
        ) : (
          <button className="ops-module" key={label} type="button" aria-pressed={done[index]} onClick={() => toggle(index)}>
            <span aria-hidden>{done[index] ? "✓" : ""}</span>{label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Training() {
  const [attention, setAttention] = useState(false)
  const people = attention ? training.filter(({ status }) => status === "Overdue") : training
  return (
    <div className="ops-demo-card">
      <h4>Summer team · training</h4>
      <div className="ops-toggles" role="group" aria-label="Filter training progress">
        <button type="button" aria-pressed={!attention} onClick={() => setAttention(false)}>Everyone</button>
        <button type="button" aria-pressed={attention} onClick={() => setAttention(true)}>Needs attention</button>
      </div>
      <div className="ops-table-wrap" tabIndex={0} role="region" aria-label="Training progress table">
        <table>
          <thead><tr>{["Name", "Role", "Progress", "Status"].map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
          <tbody>{people.map(({ name, role, percent, status }) => (
            <tr key={name}><th scope="row">{name}</th><td>{role}</td><td>{percent}%</td><td>{status}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}

function Enquiry() {
  const [approved, setApproved] = useState(false)
  const approval = useRef<HTMLHeadingElement>(null)
  const draft = useRef<HTMLHeadingElement>(null)
  return (
    <div className="ops-demo-card">
      <h4>Website form · 09:12</h4>
      <p>Hi, we’re a group of 8 looking at three nights from 14 May, with dinner on the first night. Do you have space?</p>
      <p className="ops-demo-tags">Group booking · 8 guests · 4 twin rooms available · Table for 8 at 19:30</p>
      <div className="ops-draft" hidden={approved}>
        <h5 ref={draft} tabIndex={-1}>Draft reply ready for your approval</h5>
        <p>Thank you for getting in touch. We’d be delighted to welcome your group for three nights from 14 May. We have four twin rooms available and have pencilled in a table for eight at 7.30pm on the 14th.</p>
        <button type="button" className="ops-button" onClick={() => { setApproved(true); requestAnimationFrame(() => approval.current?.focus()) }}>Approve &amp; send</button>
      </div>
      <div className="ops-draft" hidden={!approved}>
        <h5 ref={approval} tabIndex={-1}>✓ Reply sent at 09:14 in the demo</h5>
        <ul className="ops-dash">
          <li>Provisional booking added</li><li>Table held in the restaurant diary</li><li>Follow-up reminder set for 48 hours</li>
        </ul>
        <button type="button" className="ops-button" onClick={() => { setApproved(false); requestAnimationFrame(() => draft.current?.focus()) }}>Reset demo</button>
      </div>
    </div>
  )
}

const sites = [
  { name: "All sites", arrivals: 31, ready: "24/31", staff: 19, checks: 92, housekeeping: 78, alert: "Lodge 4 · boiler check due before 15:00 arrival" },
  { name: "Main house", arrivals: 23, ready: "18/23", staff: 14, checks: 100, housekeeping: 74, alert: "Room 12 · late checkout requested until 13:00" },
  { name: "Lodges", arrivals: 8, ready: "6/8", staff: 5, checks: 75, housekeeping: 88, alert: "Lodge 4 · boiler check due before 15:00 arrival" },
]

function Dashboard() {
  const [index, setIndex] = useState(0)
  const site = sites[index]
  return (
    <div className="ops-demo-card">
      <h4>Today · Saturday</h4>
      <div className="ops-toggles" role="group" aria-label="Filter by site">
        {sites.map(({ name }, i) => <button key={name} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>)}
      </div>
      <div aria-live="polite">
        <dl className="ops-dashboard">
          {[["Arrivals", site.arrivals], ["Rooms ready", site.ready], ["Staff on shift", site.staff], ["Opening checks", `${site.checks}%`], ["Housekeeping", `${site.housekeeping}%`]].map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p className="ops-draft">{site.alert}</p>
      </div>
    </div>
  )
}

const demos = [
  { label: "Staff induction", title: "A new starter, ready on day one", description: "Seasonal staff work through a short induction on their own phone — videos, procedures and quick checks — before their first shift, at their own pace.", items: ["Bite-sized modules in plain English", "Sign-offs recorded automatically", "Works on any phone, no app to install"], slug: "staff-ready", component: Induction },
  { label: "Training progress", title: "Know who’s ready, at a glance", description: "Managers see each person’s progress and who needs a nudge, with a record for audits and inspections.", items: ["Switch to Needs attention to see overdue training"], slug: "staff-ready", component: Training },
  { label: "Guest enquiries", title: "Enquiries handled while you stay in charge", description: "Enquiries are gathered, sorted and checked against availability. A reply is drafted for you to approve.", items: ["Approve the sample draft to see what happens next"], slug: "business-automation", component: Enquiry },
  { label: "Operations dashboard", title: "The whole day on one screen", description: "Arrivals, rooms, checks, staffing and open issues together, pulled from the systems you already use.", items: ["Switch between sites to see what changes"], slug: "business-hub", component: Dashboard },
]

export function Demos({ initial = 0, standalone = false }: { initial?: number; standalone?: boolean }) {
  const titleId = useId()
  return (
    <section className="ops-band ops-dark" id="demo" aria-labelledby={titleId}>
      <div className="ops-wrap">
        <div className="ops-editorial ops-demo-heading">
          <p className="ops-kicker">{standalone ? "Working demos" : "03 — See it working"}</p>
          <div><h2 id={titleId}>What it looks like day to day.</h2><p className="ops-sample">Illustrative demos · sample data, not client systems</p></div>
        </div>
        <TabGroup defaultIndex={initial}>
          <TabList className="ops-tabs" aria-label="Software demos">
            {demos.map(({ label }, i) => <Tab key={label}><span aria-hidden>0{i + 1}</span> {label}</Tab>)}
          </TabList>
          <TabPanels>
            {demos.map(({ title, description, items, slug, component: Demo }) => (
              <TabPanel key={title} className="ops-demo-panel" unmount={false}>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul className="ops-dash">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                  {!standalone && <Link className="ops-text-link" href={`/demos/${slug}`}>Open the full demo →</Link>}
                </div>
                <Demo />
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
      </div>
    </section>
  )
}
