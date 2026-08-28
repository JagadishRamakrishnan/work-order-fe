import { useNavigate } from "react-router-dom";
import { Eye,Download } from "lucide-react";
import { Invoice } from "../../types/invoice";
import { Customer } from "../../types/customer";
import { WorkOrder } from "../../types/workOrder";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import { useDownloadInvoicePdf } from "../../hooks/useInvoices";
export function InvoiceTable({invoices}:{invoices:Invoice[]}){const navigate=useNavigate();
const download=useDownloadInvoicePdf();
return <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="min-w-[760px] w-full"><thead className="bg-surface-muted"><tr>{["Invoice Number","Customer","Date","Amount","Actions"].map(h=><th key={h} className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-ink-500">{h}</th>)}</tr></thead><tbody className="divide-y divide-ink-100">{invoices.map(i=>{const customer=i.customer as Customer;
const wo=i.workOrder as WorkOrder;
return <tr key={i._id} className="transition hover:bg-brand-50/40"><td className="px-5 py-4 font-semibold text-brand-700">{i.invoiceNumber}</td><td className="px-5 py-4 text-sm font-semibold text-ink-900">{typeof customer==="object"?customer.name:wo?.customer?.name??"—"}</td><td className="px-5 py-4 text-sm text-ink-700">{formatDate(i.createdAt)}</td><td className="px-5 py-4 text-sm font-semibold text-ink-900">{formatCurrency(i.grandTotal)}</td><td className="px-5 py-4"><div className="flex items-center gap-2"><button title="View" onClick={()=>navigate(`/invoices/${i._id}`)} className="rounded-lg bg-violet-50 p-2 text-violet-600 hover:bg-violet-100"><Eye className="h-4 w-4"/></button><button title="Download PDF" onClick={()=>download.mutate({id:i._id,invoiceNumber:i.invoiceNumber})} className="rounded-lg bg-green-50 p-2 text-green-600 hover:bg-green-100"><Download className="h-4 w-4"/></button></div></td></tr>})}</tbody></table></div></div>}
