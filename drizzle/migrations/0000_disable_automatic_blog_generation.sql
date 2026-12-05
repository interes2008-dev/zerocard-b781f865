DO $$
DECLARE generation_job record;
BEGIN
  FOR generation_job IN SELECT jobid FROM cron.job WHERE jobname = 'daily-hot-blog-post-all-langs' LOOP
    PERFORM cron.alter_job(generation_job.jobid, active := false);
  END LOOP;
END $$;