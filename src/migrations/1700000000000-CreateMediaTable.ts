import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateMediaTable1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "media",
        columns: [
          {
            name: "id",
            type: "serial",
            isPrimary: true,
          },
          {
            name: "title",
            type: "varchar",
            length: "255",
            isNullable: false,
          },
          {
            name: "type",
            type: "enum",
            enum: ["Movie", "TV Show"],
            isNullable: false,
          },
          {
            name: "director",
            type: "varchar",
            length: "255",
            isNullable: false,
          },
          {
            name: "budget",
            type: "decimal",
            precision: 15,
            scale: 2,
            isNullable: false,
          },
          {
            name: "location",
            type: "varchar",
            length: "255",
            isNullable: false,
          },
          {
            name: "duration",
            type: "int",
            isNullable: false,
          },
          {
            name: "year_time",
            type: "int",
            isNullable: false,
          },
          {
            name: "created_at",
            type: "timestamp",
            default: "now()",
          },
          {
            name: "updated_at",
            type: "timestamp",
            default: "now()",
          },
        ],
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("media");
  }
}