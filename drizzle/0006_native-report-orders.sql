CREATE TABLE `native_report_orders` (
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
CREATE UNIQUE INDEX `native_reports_reference` ON `native_report_orders` (`platform`,`store_reference`);--> statement-breakpoint
CREATE UNIQUE INDEX `native_reports_active` ON `native_report_orders` (`user_id`,`assessment_id`) WHERE "native_report_orders"."status" IN ('pending','paid');--> statement-breakpoint
CREATE INDEX `native_reports_reconcile` ON `native_report_orders` (`status`,`checked_at`);
