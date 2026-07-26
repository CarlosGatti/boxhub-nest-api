import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotUpdateWithoutAuditRunInput } from './data-audit-snapshot-update-without-audit-run.input';

@InputType()
export class DataAuditSnapshotUpdateWithWhereUniqueWithoutAuditRunInput {

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;

    @Field(() => DataAuditSnapshotUpdateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditSnapshotUpdateWithoutAuditRunInput)
    data!: DataAuditSnapshotUpdateWithoutAuditRunInput;
}
