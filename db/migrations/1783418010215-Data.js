module.exports = class Data1783418010215 {
    name = 'Data1783418010215'

    async up(db) {
        await db.query(`CREATE TABLE "collection_created" ("id" character varying NOT NULL, "block" integer NOT NULL, "creator" text NOT NULL, "collection_address" text NOT NULL, "name" text NOT NULL, "symbol" text NOT NULL, "tx_hash" text NOT NULL, CONSTRAINT "PK_ffd8453784cc10462ec24ca903a" PRIMARY KEY ("id"))`)
        await db.query(`CREATE INDEX "IDX_50972827abe481f14413060717" ON "collection_created" ("creator") `)
        await db.query(`CREATE TABLE "listing" ("id" character varying NOT NULL, "block" integer NOT NULL, "seller" text NOT NULL, "collection_address" text NOT NULL, "status" character varying(9) NOT NULL, "token_id" numeric NOT NULL, "price" numeric NOT NULL, "tx_hash" text NOT NULL, CONSTRAINT "PK_381d45ebb8692362c156d6b87d7" PRIMARY KEY ("id"))`)
        await db.query(`CREATE INDEX "IDX_bbbc07961f986a801979d8fdcc" ON "listing" ("seller") `)
    }

    async down(db) {
        await db.query(`DROP INDEX "public"."IDX_bbbc07961f986a801979d8fdcc"`)
        await db.query(`DROP TABLE "listing"`)
        await db.query(`DROP INDEX "public"."IDX_50972827abe481f14413060717"`)
        await db.query(`DROP TABLE "collection_created"`)
    }
}
