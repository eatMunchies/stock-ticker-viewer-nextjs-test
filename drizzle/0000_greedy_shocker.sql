CREATE TABLE `api_usage` (
	`day` text PRIMARY KEY NOT NULL,
	`calls` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `companies` (
	`symbol` text PRIMARY KEY NOT NULL,
	`asset_type` text,
	`name` text,
	`description` text,
	`exchange` text,
	`currency` text,
	`country` text,
	`sector` text,
	`industry` text,
	`market_cap` integer,
	`pe_ratio` real,
	`dividend_yield` real,
	`week_52_high` real,
	`week_52_low` real,
	`official_site` text,
	`raw` text,
	`fetched_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `daily_prices` (
	`symbol` text NOT NULL,
	`date` text NOT NULL,
	`open` real NOT NULL,
	`high` real NOT NULL,
	`low` real NOT NULL,
	`close` real NOT NULL,
	`volume` integer NOT NULL,
	PRIMARY KEY(`symbol`, `date`)
);
--> statement-breakpoint
CREATE TABLE `logos` (
	`symbol` text PRIMARY KEY NOT NULL,
	`png_url` text,
	`svg_url` text,
	`svg` text,
	`fetched_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `price_syncs` (
	`symbol` text PRIMARY KEY NOT NULL,
	`last_refreshed` text NOT NULL,
	`fetched_at` integer NOT NULL
);
