import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotUpdateWithoutAuditRunInput } from './data-audit-snapshot-update-without-audit-run.input';
import { DataAuditSnapshotCreateWithoutAuditRunInput } from './data-audit-snapshot-create-without-audit-run.input';

@InputType()
export class DataAuditSnapshotUpsertWithWhereUniqueWithoutAuditRunInput {

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;

    @Field(() => DataAuditSnapshotUpdateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateWithoutAuditRunInput)
    update!: DataAuditSnapshotUpdateWithoutAuditRunInput;

    @Field(() => DataAuditSnapshotCreateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditSnapshotCreateWithoutAuditRunInput)
    create!: DataAuditSnapshotCreateWithoutAuditRunInput;
}
