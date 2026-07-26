import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSnapshotCreateWithoutAuditRunInput } from './data-audit-snapshot-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditSnapshotCreateOrConnectWithoutAuditRunInput } from './data-audit-snapshot-create-or-connect-without-audit-run.input';
import { DataAuditSnapshotCreateManyAuditRunInputEnvelope } from './data-audit-snapshot-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditSnapshotWhereUniqueInput } from './data-audit-snapshot-where-unique.input';

@InputType()
export class DataAuditSnapshotUncheckedCreateNestedManyWithoutAuditRunInput {

    @Field(() => [DataAuditSnapshotCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotCreateWithoutAuditRunInput)
    create?: Array<DataAuditSnapshotCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditSnapshotCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSnapshotCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditSnapshotCreateOrConnectWithoutAuditRunInput>;

    @Field(() => DataAuditSnapshotCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditSnapshotCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditSnapshotCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditSnapshotWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSnapshotWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditSnapshotWhereUniqueInput, 'id'>>;
}
