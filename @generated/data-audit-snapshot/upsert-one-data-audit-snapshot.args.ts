import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotCreateInput } from './data-audit-snapshot-create.input';
import { DataAuditSnapshotUpdateInput } from './data-audit-snapshot-update.input';

@ArgsType()
export class UpsertOneDataAuditSnapshotArgs {

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;

    @Field(() => DataAuditSnapshotCreateInput, {nullable:false})
    @Type(() => DataAuditSnapshotCreateInput)
    create!: DataAuditSnapshotCreateInput;

    @Field(() => DataAuditSnapshotUpdateInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateInput)
    update!: DataAuditSnapshotUpdateInput;
}
