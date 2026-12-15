select 'downloads' as metric, count(*) from invoice_downloads where internal=false
union all select 'waitlist_'||would_pay, count(*) from invoice_waitlist where internal=false group by would_pay
union all select 'waitlist_total', count(*) from invoice_waitlist where internal=false
union all select 'downloads_utm_'||coalesce(utm_source,'(none)'), count(*) from invoice_downloads where internal=false group by utm_source
union all select 'waitlist_utm_'||coalesce(utm_source,'(none)'), count(*) from invoice_waitlist where internal=false group by utm_source
union all select 'downloads_internal_excluded', count(*) from invoice_downloads where internal=true
union all select 'waitlist_internal_excluded', count(*) from invoice_waitlist where internal=true;
