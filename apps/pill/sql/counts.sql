select 'signups_total' as metric, count(*) from pill_waitlist where internal=false
union all select 'tester_optin_total', count(*) from pill_waitlist where internal=false and tester_optin
union all select 'pack_'||pack_pick, count(*) from pill_waitlist where internal=false group by pack_pick
union all select 'utm_'||coalesce(utm_source,'(none)'), count(*) from pill_waitlist where internal=false group by utm_source
union all select 'internal_excluded_signups', count(*) from pill_waitlist where internal=true
union all select 'internal_excluded_tester_optin', count(*) from pill_waitlist where internal=true and tester_optin;
