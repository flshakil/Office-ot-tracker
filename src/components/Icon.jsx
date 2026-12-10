import { IC } from '../lib/icons.js';
// IC holds static, trusted SVG path markup (no user data).
export default function Icon({ n }) {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[n] }} />;
}
