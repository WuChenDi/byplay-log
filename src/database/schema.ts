import {
  pgTable,
  text,
  timestamp,
  jsonb,
  integer,
  index,
  bigint,
  serial,
} from 'drizzle-orm/pg-core'

export const playerLogs = pgTable(
  'player_logs',
  {
    id: serial('id').primaryKey(),

    // Basic identification information
    userId: integer('user_id').notNull(),
    userIdUuid: text('user_id_uuid').notNull(),
    streamId: text('stream_id').notNull(),
    topicId: integer('topic_id'),

    // Report timestamp
    time: bigint('time', { mode: 'number' }).notNull(),

    // Version information
    version: text('version').notNull(),

    // User agent information
    ua: text('ua'),
    vendor: text('vendor'),
    platform: text('platform'),

    // Device features
    feature: jsonb('feature'),

    // Player configuration
    playerConfig: jsonb('player_config'),

    // Runtime information
    vplayerRuntime: jsonb('vplayer_runtime'),
    playerRuntime: jsonb('player_runtime'),

    // Execution progress information
    executeProgressInfos: jsonb('execute_progress_infos'),

    // Request metadata
    buryContent: text('bury_content').notNull(),
    ipAddress: text('ip_address'),
    userAgent: text('user_agent'),
    country: text('country'),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    isDeleted: integer('is_deleted').notNull().default(0),
  },
  (table) => [
    index('player_logs_user_id_idx').on(table.userId),
    index('player_logs_stream_id_idx').on(table.streamId),
    index('player_logs_time_idx').on(table.time),
    index('player_logs_bury_content_idx').on(table.buryContent),
    index('player_logs_created_at_idx').on(table.createdAt),
    index('player_logs_user_stream_idx').on(table.userId, table.streamId),
  ],
)

export type PlayerLog = typeof playerLogs.$inferSelect
export type NewPlayerLog = typeof playerLogs.$inferInsert
