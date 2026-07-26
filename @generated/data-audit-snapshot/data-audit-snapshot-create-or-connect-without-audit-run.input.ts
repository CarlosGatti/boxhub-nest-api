import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotCreateWithoutAuditRunInput } from './data-audit-snapshot-create-without-audit-run.input';

@InputType()
export class DataAuditSnapshotCreateOrConnectWithoutAuditRunInput {

    @Field(() => DataAuditSnapshotWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>;

    @Field(() => DataAuditSnapshotCreateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditSnapshotCreateWithoutAuditRunInput)
    create!: DataAuditSnapshotCreateWithoutAuditRunInput;
}
