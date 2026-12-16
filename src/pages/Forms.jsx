import { useState } from "react";
import FormField from "../components/FormField.jsx";
const initial = { name: "", email: "", password: "", confirm: "", role: "student", terms: false };
function validate(v) {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Enter a name with at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
    if (v.password.length < 8) e.password = "Password must contain at least 8 characters.";
    if (!/[A-Z]/.test(v.password) || !/[0-9]/.test(v.password)) e.password = "Use at least one uppercase letter and one number.";
    if (v.confirm !== v.password) e.confirm = "Passwords do not match.";
    if (!v.terms) e.terms = "You must accept the terms.";
    return e;
}
export default function Forms() {
    const [values, setValues] = useState(initial); const [errors, setErrors] = useState({}); const [success, setSuccess] = useState(false);
    function change(e) { const { name, value, type, checked } = e.target; setValues(v => ({ ...v, [name]: type === "checkbox" ? checked : value })); setErrors(v => ({ ...v, [name]: "" })); setSuccess(false); }
    function submit(e) { e.preventDefault(); const next = validate(values); setErrors(next); if (!Object.keys(next).length) { setSuccess(true); setValues(initial); } }
    return <><div className="page-heading"><div><p className="eyebrow">PE-I · PE-II · FORM HANDLING</p><h1>Registration & Validation</h1><p className="muted">Controlled React form, field-level validation and accessible error feedback.</p></div></div>
        <section className="form-layout"><form className="panel form-panel" onSubmit={submit} noValidate>
            <FormField label="Full name" name="name" value={values.name} onChange={change} error={errors.name} placeholder="Your full name" />
            <FormField label="Email address" name="email" type="email" value={values.email} onChange={change} error={errors.email} placeholder="you@example.com" />
            <FormField label="Password" name="password" type="password" value={values.password} onChange={change} error={errors.password} placeholder="Minimum 8 characters" />
            <FormField label="Confirm password" name="confirm" type="password" value={values.confirm} onChange={change} error={errors.confirm} placeholder="Re-enter password" />
            <FormField label="Account type" name="role" as="select" value={values.role} onChange={change} options={[{ value: "student", label: "Student" }, { value: "developer", label: "Developer" }, { value: "admin", label: "Administrator" }]} />
            <label className="terms-row"><input type="checkbox" name="terms" checked={values.terms} onChange={change} /> I agree to the terms and conditions</label>{errors.terms && <small className="field-error">{errors.terms}</small>}
            <button className="button" type="submit">Create account</button>{success && <div className="notice success" role="status">Registration validated successfully. Connect a backend to securely create accounts.</div>}
        </form><aside className="panel"><h2>Validation checklist</h2><ul className="check-list"><li>Name length validation</li><li>Email format validation</li><li>Password length and complexity</li><li>Confirm password match</li><li>Required terms acceptance</li><li>Inline accessible error messages</li><li>Controlled form state</li></ul><p className="muted readable">This is a front-end learning demo. Never store real passwords in localStorage or expose credentials in client code.</p></aside></section></>;
}
