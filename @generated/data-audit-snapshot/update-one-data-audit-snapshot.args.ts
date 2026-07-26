import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSnapshotUpdateInput } from './data-audit-snapshot-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditSnapshotArgs {

    @Field(() => DataAuditSnapshotUpdateInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateInput)
    data!: DataAuditSnapshotUpdateInput;

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;
}
