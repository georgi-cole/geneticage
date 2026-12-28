CREATE TABLE `native_biohacks_report_credits` (
	`user_id` text NOT NULL,
	`assessment_id` text,
	`platform` text NOT NULL,
	`period_id` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `native_biohacks_credits_period` ON `native_biohacks_report_credits` (`user_id`,`platform`,`period_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `native_biohacks_credits_assessment` ON `native_biohacks_report_credits` (`user_id`,`assessment_id`);--> statement-breakpoint
CREATE TABLE `native_biohacks_subscriptions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`platform` text,
	`store_reference` text,
	`receipt` text,
	`status` text DEFAULT 'new' NOT NULL,
	`period_id` text,
	`period_end` integer,
	`renewing` integer DEFAULT 0 NOT NULL,
	`test_mode` integer DEFAULT 0 NOT NULL,
	`checked_at` integer DEFAULT 0 NOT NULL,
	`verify_version` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`user_id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `native_biohacks_subscriptions_user_id_unique` ON `native_biohacks_subscriptions` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `native_biohacks_reference` ON `native_biohacks_subscriptions` (`platform`,`store_reference`);--> statement-breakpoint
CREATE INDEX `native_biohacks_reconcile` ON `native_biohacks_subscriptions` (`status`,`checked_at`);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `native_report_orders` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`assessment_id` text NOT NULL,
	`platform` text NOT NULL,
	`status` text NOT NULL,
	`created_at` text NOT NULL,
	`paid_at` text,
	`checked_at` text,
	`store_reference` text,
	`receipt` text,
	`test_mode` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `profiles`(`user_id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `native_reports_reference` ON `native_report_orders` (`platform`,`store_reference`);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `native_reports_active` ON `native_report_orders` (`user_id`,`assessment_id`) WHERE "native_report_orders"."status" IN ('pending','paid');--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `native_reports_reconcile` ON `native_report_orders` (`status`,`checked_at`);