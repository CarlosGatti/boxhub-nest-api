import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDataAuditSnapshotOrThrowArgs {

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;
}
