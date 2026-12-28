CREATE TABLE `biohacks_report_credits` (
	`user_id` text NOT NULL,
	`assessment_id` text NOT NULL,
	`live_mode` integer NOT NULL,
	`period_start` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `biohacks_credits_period` ON `biohacks_report_credits` (`user_id`,`live_mode`,`period_start`);--> statement-breakpoint
CREATE UNIQUE INDEX `biohacks_credits_assessment` ON `biohacks_report_credits` (`user_id`,`live_mode`,`assessment_id`);--> statement-breakpoint
CREATE TABLE `biohacks_subscriptions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`live_mode` integer NOT NULL,
	`price_id` text NOT NULL,
	`status` text NOT NULL,
	`session_id` text,
	`subscription_id` text,
	`customer_id` text,
	`period_start` integer,
	`period_end` integer,
	`verify_version` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`user_id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `biohacks_subscriptions_session` ON `biohacks_subscriptions` (`session_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `biohacks_subscriptions_provider` ON `biohacks_subscriptions` (`subscription_id`);--> statement-breakpoint
CREATE INDEX `biohacks_subscriptions_owner` ON `biohacks_subscriptions` (`user_id`,`live_mode`);--> statement-breakpoint
CREATE UNIQUE INDEX `biohacks_subscriptions_active` ON `biohacks_subscriptions` (`user_id`,`live_mode`) WHERE "biohacks_subscriptions"."status" IN ('pending','active','past_due');