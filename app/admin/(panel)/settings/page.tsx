import { ActionForm } from "@/components/admin/ActionForm";
import { when } from "@/lib/admin";
import { requireUser, type User } from "@/lib/server/auth";
import { all } from "@/lib/server/db";
import { emailReady, notifyAddress } from "@/lib/server/email";
import { addUser, changePassword, saveNotifyEmail, toggleUser } from "../../actions";

export const metadata = { title: "Settings" };
export default async function Settings() {
  const user = await requireUser();
  const admin = user.role === "admin";
  const users = admin ? all<User & { active: number }>("SELECT id, email, name, role, active FROM users ORDER BY name") : [];
  const log = admin ? all<{ id: number; at: string; actor: string; action: string; detail: string }>("SELECT * FROM audit_log ORDER BY id DESC LIMIT 40") : [];
  return (
    <>
      <h1>Settings</h1>
      <div className="acols even">
        <div>
          <ActionForm action={changePassword} label="Change password"><h2>Your password</h2><p className="muted">You will be signed out everywhere.</p>
            <div className="field"><label htmlFor="current">Current password</label><input id="current" name="current" type="password" autoComplete="current-password" required /></div>
            <div className="field"><label htmlFor="next">New password</label><small id="nh">At least 12 characters.</small><input id="next" name="next" type="password" autoComplete="new-password" aria-describedby="nh" required /></div></ActionForm>
          {admin && <ActionForm action={saveNotifyEmail} label="Save address"><h2>New enquiry emails</h2><p>{emailReady() ? "Email sending is set up." : "Email sending is not set up. Enquiries are saved here, but nobody is emailed."}</p>
            <div className="field"><label htmlFor="notify">Send them to</label><input id="notify" name="email" type="email" defaultValue={notifyAddress()} required /></div></ActionForm>}
        </div>
        {admin && <div>
          <section className="panel"><h2>Staff accounts</h2>{users.map((u) => <div key={u.id} className="ahead"><div>{u.name} <span className="tag">{u.role === "admin" ? "Administrator" : "Staff"}</span><div className="muted">{u.email}</div></div>{u.id !== user.id && <form action={toggleUser}><input type="hidden" name="id" value={u.id} /><button className="btn line small" aria-label={`${u.active ? "Disable" : "Enable"} ${u.name}`}>{u.active ? "Disable" : "Enable"}</button></form>}</div>)}</section>
          <ActionForm action={addUser} label="Create account" reset><h2>Add someone</h2>
            <div className="field"><label htmlFor="uname">Name</label><input id="uname" name="name" autoComplete="off" required /></div>
            <div className="field"><label htmlFor="uemail">Email address</label><input id="uemail" name="email" type="email" autoComplete="off" required /></div>
            <div className="field"><label htmlFor="role">Role</label><small id="rh">Only administrators can delete, download all enquiries and manage accounts.</small><select id="role" name="role" aria-describedby="rh"><option value="staff">Staff</option><option value="admin">Administrator</option></select></div>
            <div className="field"><label htmlFor="upass">First password</label><input id="upass" name="password" type="password" autoComplete="new-password" required /></div></ActionForm>
        </div>}
      </div>
      {admin && <section className="panel"><h2>Recent activity</h2><table className="table stack"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Detail</th></tr></thead><tbody>{log.map((l) => <tr key={l.id}><td data-l="When">{when(l.at)}</td><td data-l="Who">{l.actor}</td><td data-l="What">{l.action}</td><td data-l="Detail">{l.detail}</td></tr>)}</tbody></table></section>}
    </>
  );
}
