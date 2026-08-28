import { SelectHTMLAttributes, forwardRef } from "react";
interface SelectOption{label:string;
value:string} interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>{label?:string;
error?:string;
options:SelectOption[];
placeholder?:string}
export const Select=forwardRef<HTMLSelectElement,SelectProps>(({label,error,options,placeholder,className="",id,...rest},ref)=>{const selectId=id??label?.toLowerCase().replace(/\s+/g,"-");
return <div className="flex flex-col gap-1.5">{label&&<label htmlFor={selectId} className="text-sm font-semibold text-ink-700">{label}</label>}<select ref={ref} id={selectId} className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 ${error?"border-red-400":"border-ink-200"} ${className}`} {...rest}>{placeholder&&<option value="" disabled>{placeholder}</option>}{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select>{error&&<span className="text-xs font-medium text-red-600">{error}</span>}</div>});
Select.displayName="Select";
