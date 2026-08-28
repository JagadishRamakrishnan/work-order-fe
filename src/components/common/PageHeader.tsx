import { ReactNode } from "react";
export function PageHeader({title,description,action}:{title:string;
description?:string;
action?:ReactNode}){return <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="text-2xl font-bold tracking-tight text-ink-900">{title}</h1>{description&&<p className="mt-1.5 text-sm text-ink-500">{description}</p>}</div>{action&&<div className="flex-shrink-0">{action}</div>}</div>}
