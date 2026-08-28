import { TextareaHTMLAttributes, forwardRef } from "react";
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>{label?:string;
error?:string}
export const Textarea=forwardRef<HTMLTextAreaElement,TextareaProps>(({label,error,className="",id,rows=3,...rest},ref)=>{const textareaId=id??label?.toLowerCase().replace(/\s+/g,"-");
return <div className="flex flex-col gap-1.5">{label&&<label htmlFor={textareaId} className="text-sm font-semibold text-ink-700">{label}</label>}<textarea ref={ref} id={textareaId} rows={rows} className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm outline-none transition placeholder:text-ink-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 ${error?"border-red-400":"border-ink-200"} ${className}`} {...rest}/>{error&&<span className="text-xs font-medium text-red-600">{error}</span>}</div>});
Textarea.displayName="Textarea";
