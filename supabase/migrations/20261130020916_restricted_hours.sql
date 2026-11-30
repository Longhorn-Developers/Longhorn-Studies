-- id_required in spot hours replaced with a restricted boolean: 
--   * frontend just renders restricted icon based on this
--   * access details are left to the spot description (or filled from id_majors and id_college columns) 
--   * id_majors and id_college columns are retained for query functionality

alter table public.spot_hours
  add column restricted boolean not null default false;

-- transfer old spot_hours entries if there are any
update public.spot_hours
   set restricted = true
 where id_required = 'specific';

-- remove id_required rules, the column, and its option list
alter table public.spot_hours
  drop constraint spot_hours_id_lists,
  drop constraint spot_hours_unique_period;

alter table public.spot_hours
  drop column id_required;

drop type public.id_required;

alter table public.spot_hours
  -- prevent college/major lists on non-restricted spots
  add constraint spot_hours_id_lists
    check (restricted or cardinality(id_colleges) + cardinality(id_majors) = 0),
  -- time slots with same college/major lists must be unique!
  add constraint spot_hours_unique_period
    unique (spot_id, weekdays, opens, restricted, id_colleges, id_majors);

comment on column public.spot_hours.restricted is 'only some students can use the spot during these hours (those in id_colleges/id_majors, those listed in spot description, or unknown)';