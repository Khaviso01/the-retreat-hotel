
import { Check } from 'lucide-react';
import { getPasswordStrength, passwordRules } from '../../lib/password';

type PasswordRequirementsProps = {
  password: string;
};

// Show the password policy and validation feedback.
export function PasswordRequirements({
  password,
}: PasswordRequirementsProps) {
  const strength = getPasswordStrength(password);

  const strengthLabel =
    strength <= 2 ? 'Weak' : strength <= 4 ? 'Almost there' : 'Strong';

  return (
    <div className="password-requirements" aria-live="polite">
      <div className="password-strength">
        <span>Password strength</span>
        <strong>{password ? strengthLabel : 'Not entered'}</strong>
      </div>

      {/* Show only outstanding requirements, then a single success message. */}
      {strength === passwordRules.length ? (
        <p style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0 0', fontSize: 12, color: 'var(--green, #3E654A)' }}>
          <Check size={14} aria-hidden="true" />
          All password requirements met.
        </p>
      ) : (
        <p style={{ margin: '6px 0 0', fontSize: 12, lineHeight: 1.5 }}>
          {passwordRules.filter((rule) => !rule.test(password)).map((rule) => rule.label).join(' · ')}
        </p>
      )}
    </div>
  );
}
