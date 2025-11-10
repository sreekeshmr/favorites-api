import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

export enum MediaType {
  MOVIE = "Movie",
  TV_SHOW = "TV Show",
}

@Entity("media")
export class Media {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({ type: "enum", enum: MediaType })
  type!: MediaType;

  @Column({ type: "varchar", length: 255 })
  director!: string;

  @Column({ type: "decimal", precision: 15, scale: 2 })
  budget!: number;

  @Column({ type: "varchar", length: 255 })
  location!: string;

  @Column({ type: "int" })
  duration!: number; // in minutes

  @Column({ type: "int", name: "year_time" })
  yearTime!: number; // release year

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}