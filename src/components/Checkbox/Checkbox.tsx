
import './Checkbox.scss';

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label: string };
export default function Checkbox({ label, ...rest }: Props){
  return (
    <label className="check">
      <input type="checkbox" className="check__input" {...rest} />
      <span className="check__label">{label}</span>
    </label>
  )
}
