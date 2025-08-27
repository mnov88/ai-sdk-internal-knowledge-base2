DROP TABLE "User";--> statement-breakpoint
ALTER TABLE "Chat" DROP CONSTRAINT "Chat_author_User_email_fk";
--> statement-breakpoint
ALTER TABLE "Chat" ALTER COLUMN "author" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "Chat" RENAME COLUMN "author" TO "authorId";--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "Chat" ADD CONSTRAINT "Chat_authorId_users_sync_id_fk" FOREIGN KEY ("authorId") REFERENCES "neon_auth"."users_sync"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;