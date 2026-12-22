import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';
import { toc, body } from '@/legal/terms';
export const metadata: Metadata = { title: 'Terms of Service | Settle Up' };
export default function Page() { return <Legal toc={toc} body={body} />; }
