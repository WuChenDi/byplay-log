CREATE TABLE "player_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"user_id_uuid" text NOT NULL,
	"stream_id" text NOT NULL,
	"topic_id" integer,
	"time" bigint NOT NULL,
	"version" text NOT NULL,
	"ua" text,
	"vendor" text,
	"platform" text,
	"feature" jsonb,
	"player_config" jsonb,
	"vplayer_runtime" jsonb,
	"player_runtime" jsonb,
	"execute_progress_infos" jsonb,
	"bury_content" text NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"country" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"is_deleted" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE INDEX "player_logs_user_id_idx" ON "player_logs" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "player_logs_stream_id_idx" ON "player_logs" USING btree ("stream_id");--> statement-breakpoint
CREATE INDEX "player_logs_time_idx" ON "player_logs" USING btree ("time");--> statement-breakpoint
CREATE INDEX "player_logs_bury_content_idx" ON "player_logs" USING btree ("bury_content");--> statement-breakpoint
CREATE INDEX "player_logs_created_at_idx" ON "player_logs" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "player_logs_user_stream_idx" ON "player_logs" USING btree ("user_id","stream_id");