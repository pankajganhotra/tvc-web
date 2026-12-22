import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';
import { toc, body } from '@/legal/privacy';
export const metadata: Metadata = { title: 'Privacy Policy | Settle Up' };
export default function Page() { return <Legal toc={toc} body={body} />; }
